// Minimal echo bot — grammY (TypeScript). Node.js 18+, grammy@^1.30.0
// Token faqat env'dan. Hech qachon tokenni log qilmang.
import { Bot, GrammyError, HttpError } from "grammy";

const token = process.env.BOT_TOKEN;
if (!token) throw new Error("BOT_TOKEN env yoʻq — .env.example ga qarang");

const bot = new Bot(token);

// /start buyrugʻi
bot.command("start", (ctx) => ctx.reply("Salom! Matn yuboring, qaytaraman."));

// Matnni echo qilish
bot.on("message:text", async (ctx) => {
  await ctx.reply(ctx.message.text);
});

// Xatoliklarni markaziy ishlash (rate-limit retry_after bilan)
bot.catch(async (err) => {
  const e = err.error;
  if (e instanceof GrammyError) {
    // 429 = flood; Telegram retry_after soniyasini beradi
    const retry = (e.parameters as any)?.retry_after;
    if (retry) { console.warn(`flood: ${retry}s kutiladi`); return; }
    console.error("Telegram API xatosi:", e.description);
  } else if (e instanceof HttpError) {
    console.error("Tarmoq xatosi:", e);
  } else {
    console.error("Nomaʼlum xato:", e);
  }
});

// Long polling (oddiy ishga tushirish). Scale uchun webhook -> M42.
bot.start();
