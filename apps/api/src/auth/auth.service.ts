import {
  BadRequestException,
  ConflictException,
  HttpException,
  HttpStatus,
  Inject,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { hash, verify } from 'argon2';
import { createHash, randomBytes, randomInt } from 'node:crypto';
import {
  loginSchema,
  registerSchema,
  verifySchema,
  phoneRegisterSchema,
  phoneRequestSchema,
  phoneVerifySchema,
  type LoginInput,
  type RegisterInput,
} from '@jovo/shared';
import { PrismaService } from '../prisma.service';
import { SmsService } from './sms.service';

type SessionMeta = { userAgent: string | undefined; ip: string | undefined };

@Injectable()
export class AuthService {
  constructor(
    @Inject(PrismaService) private readonly prisma: PrismaService,
    @Inject(JwtService) private readonly jwt: JwtService,
    @Inject(SmsService) private readonly sms: SmsService,
  ) {}

  /**
   * Failed password logins per identity+IP. The OTP paths are throttled through
   * VerificationChallenge rows, but password login wrote nothing, so it could be
   * brute-forced. In-memory means per-instance: behind several API instances put
   * the limit in Redis or at the edge as well.
   */
  private readonly loginFailures = new Map<string, { count: number; firstAt: number }>();
  private static readonly LOGIN_WINDOW_MS = 15 * 60 * 1000;
  private static readonly LOGIN_MAX_FAILURES = 10;

  private tokenHash(token: string) {
    return createHash('sha256').update(token).digest('hex');
  }

  private loginKey(email: string, ip: string | undefined) {
    return `${email}|${ip ?? 'no-ip'}`;
  }

  private assertLoginAllowed(key: string) {
    const entry = this.loginFailures.get(key);
    if (!entry) return;
    if (Date.now() - entry.firstAt > AuthService.LOGIN_WINDOW_MS) {
      this.loginFailures.delete(key);
      return;
    }
    if (entry.count >= AuthService.LOGIN_MAX_FAILURES) {
      throw new HttpException('Juda ko‘p urinish. 15 daqiqadan keyin qayta urinib ko‘ring', HttpStatus.TOO_MANY_REQUESTS);
    }
  }

  private recordLoginFailure(key: string) {
    const entry = this.loginFailures.get(key);
    if (!entry || Date.now() - entry.firstAt > AuthService.LOGIN_WINDOW_MS) {
      this.loginFailures.set(key, { count: 1, firstAt: Date.now() });
      return;
    }
    entry.count += 1;
    // Keep the map from growing without bound on a long-lived process.
    if (this.loginFailures.size > 10_000) {
      for (const [mapKey, value] of this.loginFailures) {
        if (Date.now() - value.firstAt > AuthService.LOGIN_WINDOW_MS) this.loginFailures.delete(mapKey);
      }
    }
  }

  private mapUser(user: any) {
    return {
      id: user.id,
      username: user.username,
      displayName: user.profile?.displayName ?? user.username,
      avatarUrl: user.profile?.avatarUrl ?? null,
      bio: user.profile?.bio ?? null,
    };
  }

  async register(raw: RegisterInput) {
    const input = registerSchema.parse(raw);
    if (process.env.NODE_ENV === 'production' && process.env.OTP_EMAIL_PROVIDER_ENABLED !== 'true') {
      throw new ServiceUnavailableException('Production email provider konfiguratsiya qilinmagan');
    }
    const recentChallenges = await this.prisma.verificationChallenge.count({
      where: {
        identity: input.email,
        purpose: 'REGISTER',
        createdAt: { gt: new Date(Date.now() - 60 * 60 * 1000) },
      },
    });
    if (recentChallenges >= 5) {
      throw new HttpException('Juda ko‘p urinish. Bir soatdan keyin qayta urinib ko‘ring', HttpStatus.TOO_MANY_REQUESTS);
    }
    const duplicate = await this.prisma.user.findFirst({
      where: {
        OR: [{ username: input.username }, { identities: { some: { type: 'EMAIL', value: input.email } } }],
      },
      select: { id: true },
    });
    if (duplicate) throw new ConflictException('Email yoki username allaqachon band');

    const code = randomInt(100000, 1000000).toString();
    const [passwordHash, codeHash] = await Promise.all([hash(input.password), hash(code)]);
    await this.prisma.$transaction(async (tx) => {
      await tx.user.create({
        data: {
          username: input.username,
          profile: { create: { displayName: input.displayName } },
          preferences: { create: {} },
          privacy: { create: {} },
          status: { create: {} },
          identities: { create: { type: 'EMAIL', value: input.email } },
          password: { create: { passwordHash } },
        },
      });
      await tx.verificationChallenge.create({
        data: {
          identity: input.email,
          purpose: 'REGISTER',
          codeHash,
          expiresAt: new Date(Date.now() + 10 * 60 * 1000),
        },
      });
    });

    return {
      message: "Tasdiqlash kodi yuborildi",
      ...(process.env.NODE_ENV !== 'production' && process.env.DEV_SHOW_VERIFICATION_CODE === 'true'
        ? { devVerificationCode: code }
        : {}),
    };
  }

  async verify(raw: unknown) {
    const input = verifySchema.parse(raw);
    const challenge = await this.prisma.verificationChallenge.findFirst({
      where: {
        identity: input.email,
        purpose: 'REGISTER',
        consumedAt: null,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: 'desc' },
    });
    if (!challenge) throw new NotFoundException('Faol tasdiqlash kodi topilmadi');
    if (challenge.attempts >= 5) throw new BadRequestException('Urinishlar soni tugadi');
    if (!(await verify(challenge.codeHash, input.code))) {
      await this.prisma.verificationChallenge.update({
        where: { id: challenge.id },
        data: { attempts: { increment: 1 } },
      });
      throw new BadRequestException("Tasdiqlash kodi noto'g'ri");
    }
    await this.prisma.$transaction([
      this.prisma.verificationChallenge.update({
        where: { id: challenge.id },
        data: { consumedAt: new Date() },
      }),
      this.prisma.authIdentity.update({
        where: { type_value: { type: 'EMAIL', value: input.email } },
        data: { verifiedAt: new Date() },
      }),
    ]);
    return { message: 'Hisob tasdiqlandi' };
  }

  private otpDevPayload(code: string, delivered: boolean) {
    if (!delivered && process.env.NODE_ENV !== 'production' && process.env.DEV_SHOW_VERIFICATION_CODE === 'true') {
      return { devVerificationCode: code };
    }
    return {};
  }

  private async assertNotRateLimited(identity: string) {
    const recent = await this.prisma.verificationChallenge.count({
      where: {
        identity,
        purpose: { in: ['REGISTER', 'LOGIN'] },
        createdAt: { gt: new Date(Date.now() - 60 * 60 * 1000) },
      },
    });
    if (recent >= 5) {
      throw new HttpException('Juda ko‘p urinish. Bir soatdan keyin qayta urinib ko‘ring', HttpStatus.TOO_MANY_REQUESTS);
    }
  }

  /** Phone registration — creates an account and sends a REGISTER OTP (passwordless). */
  async phoneRegister(raw: unknown) {
    const input = phoneRegisterSchema.parse(raw);
    if (process.env.NODE_ENV === 'production' && !this.sms.enabled) {
      throw new ServiceUnavailableException('Production SMS provider konfiguratsiya qilinmagan');
    }
    await this.assertNotRateLimited(input.phone);

    const existing = await this.prisma.authIdentity.findUnique({
      where: { type_value: { type: 'PHONE', value: input.phone } },
      select: { userId: true, verifiedAt: true },
    });
    if (existing?.verifiedAt) throw new ConflictException('Bu raqam allaqachon ro‘yxatdan o‘tgan');

    const usernameTaken = await this.prisma.user.findFirst({
      where: { username: input.username, ...(existing ? { id: { not: existing.userId } } : {}) },
      select: { id: true },
    });
    if (usernameTaken) throw new ConflictException('Username allaqachon band');

    const code = randomInt(100000, 1000000).toString();
    const codeHash = await hash(code);
    const challengeData = {
      identity: input.phone,
      purpose: 'REGISTER' as const,
      codeHash,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000),
    };

    if (existing) {
      // Unverified account from a previous attempt: adopt the name the user
      // just typed (it was checked for conflicts above), then resend a code.
      // Without this the account silently kept the first attempt's username.
      await this.prisma.$transaction([
        this.prisma.user.update({
          where: { id: existing.userId },
          data: {
            username: input.username,
            profile: { update: { displayName: input.displayName } },
          },
        }),
        this.prisma.verificationChallenge.create({ data: challengeData }),
      ]);
    } else {
      await this.prisma.$transaction(async (tx) => {
        await tx.user.create({
          data: {
            username: input.username,
            profile: { create: { displayName: input.displayName } },
            preferences: { create: {} },
            privacy: { create: {} },
            status: { create: {} },
            identities: { create: { type: 'PHONE', value: input.phone } },
          },
        });
        await tx.verificationChallenge.create({ data: challengeData });
      });
    }

    const { delivered } = await this.sms.sendOtp(input.phone, code);
    return { message: 'Tasdiqlash kodi yuborildi', ...this.otpDevPayload(code, delivered) };
  }

  /** Request a LOGIN OTP for an existing, verified phone number. */
  async phoneRequestCode(raw: unknown) {
    const input = phoneRequestSchema.parse(raw);
    if (process.env.NODE_ENV === 'production' && !this.sms.enabled) {
      throw new ServiceUnavailableException('Production SMS provider konfiguratsiya qilinmagan');
    }
    const identity = await this.prisma.authIdentity.findUnique({
      where: { type_value: { type: 'PHONE', value: input.phone } },
      select: { verifiedAt: true },
    });
    if (!identity?.verifiedAt) throw new NotFoundException('Bu raqam ro‘yxatdan o‘tmagan');
    await this.assertNotRateLimited(input.phone);

    const code = randomInt(100000, 1000000).toString();
    const codeHash = await hash(code);
    await this.prisma.verificationChallenge.create({
      data: {
        identity: input.phone,
        purpose: 'LOGIN',
        codeHash,
        expiresAt: new Date(Date.now() + 10 * 60 * 1000),
      },
    });
    const { delivered } = await this.sms.sendOtp(input.phone, code);
    return { message: 'Tasdiqlash kodi yuborildi', ...this.otpDevPayload(code, delivered) };
  }

  /** Verify a phone OTP (register or login) and issue a session. */
  async phoneVerify(raw: unknown, meta: SessionMeta) {
    const input = phoneVerifySchema.parse(raw);
    const challenge = await this.prisma.verificationChallenge.findFirst({
      where: {
        identity: input.phone,
        purpose: { in: ['REGISTER', 'LOGIN'] },
        consumedAt: null,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: 'desc' },
    });
    if (!challenge) throw new NotFoundException('Faol tasdiqlash kodi topilmadi');
    if (challenge.attempts >= 5) throw new BadRequestException('Urinishlar soni tugadi');
    if (!(await verify(challenge.codeHash, input.code))) {
      await this.prisma.verificationChallenge.update({
        where: { id: challenge.id },
        data: { attempts: { increment: 1 } },
      });
      throw new BadRequestException("Tasdiqlash kodi noto'g'ri");
    }

    const identity = await this.prisma.authIdentity.findUnique({
      where: { type_value: { type: 'PHONE', value: input.phone } },
      include: { user: { include: { profile: true } } },
    });
    if (!identity) throw new NotFoundException('Hisob topilmadi');

    await this.prisma.$transaction([
      this.prisma.verificationChallenge.update({ where: { id: challenge.id }, data: { consumedAt: new Date() } }),
      ...(identity.verifiedAt
        ? []
        : [this.prisma.authIdentity.update({ where: { id: identity.id }, data: { verifiedAt: new Date() } })]),
    ]);

    return this.createSession(identity.user, meta);
  }

  async login(raw: LoginInput, meta: { userAgent: string | undefined; ip: string | undefined }) {
    const input = loginSchema.parse(raw);
    const key = this.loginKey(input.email, meta.ip);
    this.assertLoginAllowed(key);
    const identity = await this.prisma.authIdentity.findUnique({
      where: { type_value: { type: 'EMAIL', value: input.email } },
      include: {
        user: { include: { password: true, profile: true } },
      },
    });
    if (!identity?.verifiedAt || !identity.user.password) {
      this.recordLoginFailure(key);
      throw new UnauthorizedException("Email yoki parol noto'g'ri");
    }
    if (!(await verify(identity.user.password.passwordHash, input.password))) {
      this.recordLoginFailure(key);
      throw new UnauthorizedException("Email yoki parol noto'g'ri");
    }
    this.loginFailures.delete(key);
    return this.createSession(identity.user, meta);
  }

  private async createSession(
    user: { id: string; username: string; profile?: { displayName: string; avatarUrl: string | null; bio: string | null } | null },
    meta: { userAgent: string | undefined; ip: string | undefined },
  ) {
    const refreshToken = randomBytes(48).toString('base64url');
    const days = Number(process.env.REFRESH_TOKEN_DAYS ?? 30);
    const secret = process.env.JWT_ACCESS_SECRET;
    if (!secret) throw new Error('JWT_ACCESS_SECRET majburiy');
    const session = await this.prisma.session.create({
      data: {
        userId: user.id,
        refreshTokenHash: this.tokenHash(refreshToken),
        ...(meta.userAgent ? { userAgent: meta.userAgent.slice(0, 512) } : {}),
        ...(meta.ip ? { ipHash: this.tokenHash(meta.ip) } : {}),
        expiresAt: new Date(Date.now() + days * 86400000),
      },
    });
    const accessToken = await this.jwt.signAsync(
      { sub: user.id, sid: session.id },
      {
        secret,
        expiresIn: (process.env.JWT_ACCESS_TTL ?? '15m') as any,
      },
    );
    return { accessToken, refreshToken, user: this.mapUser(user) };
  }

  async refresh(refreshToken: string | undefined) {
    if (!refreshToken) throw new UnauthorizedException('Refresh token topilmadi');
    const session = await this.prisma.session.findUnique({
      where: { refreshTokenHash: this.tokenHash(refreshToken) },
      include: { user: { include: { profile: true } } },
    });
    if (!session || session.revokedAt || session.expiresAt <= new Date()) {
      throw new UnauthorizedException('Refresh sessiyasi yaroqsiz');
    }
    const next = randomBytes(48).toString('base64url');
    const secret = process.env.JWT_ACCESS_SECRET;
    if (!secret) throw new Error('JWT_ACCESS_SECRET majburiy');
    await this.prisma.session.update({
      where: { id: session.id },
      data: { refreshTokenHash: this.tokenHash(next), lastUsedAt: new Date() },
    });
    const accessToken = await this.jwt.signAsync(
      { sub: session.userId, sid: session.id },
      { secret, expiresIn: (process.env.JWT_ACCESS_TTL ?? '15m') as any },
    );
    return { accessToken, refreshToken: next, user: this.mapUser(session.user) };
  }

  async logout(sessionId: string) {
    await this.prisma.session.updateMany({
      where: { id: sessionId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    return { message: 'Sessiya yakunlandi' };
  }

  async sessions(userId: string) {
    return this.prisma.session.findMany({
      where: { userId },
      select: { id: true, userAgent: true, createdAt: true, lastUsedAt: true, expiresAt: true, revokedAt: true },
      orderBy: { lastUsedAt: 'desc' },
    });
  }

  async revokeSession(userId: string, sessionId: string) {
    const result = await this.prisma.session.updateMany({
      where: { id: sessionId, userId },
      data: { revokedAt: new Date() },
    });
    if (!result.count) throw new NotFoundException('Sessiya topilmadi');
    return { message: 'Sessiya bekor qilindi' };
  }
}
