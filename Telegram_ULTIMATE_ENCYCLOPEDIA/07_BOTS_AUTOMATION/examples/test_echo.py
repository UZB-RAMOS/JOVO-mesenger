"""Mock test — echo handler (real Telegram chaqirilmaydi). pytest + pytest-asyncio.
Maqsad: handler mantigʻini mock Message bilan tekshirish."""
import asyncio
from unittest.mock import AsyncMock, MagicMock

import aiogram_echo


def test_echo_replies_same_text():
    msg = MagicMock()
    msg.text = "hello"
    msg.answer = AsyncMock()
    asyncio.run(aiogram_echo.echo(msg))
    msg.answer.assert_awaited_once_with("hello")


def test_echo_ignores_non_text():
    msg = MagicMock()
    msg.text = None
    msg.answer = AsyncMock()
    asyncio.run(aiogram_echo.echo(msg))
    msg.answer.assert_not_awaited()
