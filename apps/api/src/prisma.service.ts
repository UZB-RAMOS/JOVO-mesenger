import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './generated/prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy {
  constructor() {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error('DATABASE_URL majburiy');
    // PGlite is a single in-process database engine. When the connection pool
    // opens several sockets and runs queries concurrently against it, included
    // relations (e.g. `chat`, `sender`) intermittently come back null, which
    // surfaces as random 500s on chat open ("Serverda kutilmagan xato").
    // Capping the pool at a single connection serializes all queries through
    // one socket, matching PGlite's single-threaded nature and removing the race.
    // A real Postgres server ignores this cap safely; raise it there if needed.
    const poolMax = Number(process.env.DB_POOL_MAX ?? 1);
    super({ adapter: new PrismaPg({ connectionString, max: poolMax }) });
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
