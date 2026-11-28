"""Minimal echo bot — aiogram (Python). Python 3.10+, aiogram>=3.13,<4.
Token faqat env'dan. Hech qachon tokenni log qilmang."""
import asyncio
import logging
import os

from aiogram import Bot, Dispatcher
from aiogram.filters import CommandStart
from aiogram.types import Message
from aiogram.exceptions import TelegramRetryAfter, TelegramAPIError

logging.basicConfig(level=logging.INFO)
dp = Dispatcher()


@dp.message(CommandStart())
async def start(message: Message) -> None:
    await message.answer("Salom! Matn yuboring, qaytaraman.")


@dp.message()
async def echo(message: Message) -> None:
    if message.text:
        try:
            await message.answer(message.text)
        except TelegramRetryAfter as e:
            # flood: Telegram retry_after soniyasini beradi
            logging.warning("flood: %ss kutiladi", e.retry_after)
            await asyncio.sleep(e.retry_after)
        except TelegramAPIError as e:
            logging.error("Telegram API xatosi: %s", e)


async def main() -> None:
    token = os.environ.get("BOT_TOKEN")
    if not token:
        raise RuntimeError("BOT_TOKEN env yoʻq — .env.example ga qarang")
    bot = Bot(token)
    # Long polling. Scale uchun webhook -> M42.
    await dp.start_polling(bot)


if __name__ == "__main__":
    asyncio.run(main())
