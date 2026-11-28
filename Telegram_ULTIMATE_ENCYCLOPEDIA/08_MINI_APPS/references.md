# M08 — Rasmiy manbalar (References)

> Tier A (CORE = core.telegram.org). `ASSETS/sources.csv` da qayd. Imlo: prompt section 10 (oʻ/gʻ).

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-010 | https://core.telegram.org/bots/webapps | Mini App asoslari, 7 usul, initData, ThemeParams, BottomButton, Haptics, CloudStorage, viewport, versiya | Oʻqildi 2026‑11‑25 (HTTP 200). Koʻpi **verbatim**; **validatsiya boʻlimi xulosa** (tasdiqlansin). |
| — | https://core.telegram.org/bots/api | WebApp obyektlari, answerWebAppQuery (E2) | Keyin. |
| SRC-018 | https://telegram.org/tos/mini-apps | Mini App shartlari | Tekshirildi 2026-11-25 (HTTP 200, "Terms of Service for Mini Apps"). Mazmuni M43 da. |

**Tasdiqlangan (verbatim):** 7 usul, `initData`/`initDataUnsafe`, ThemeParams, BottomButton (eski MainButton, 7.10), Haptics, CloudStorage 1024 (LIM-005), viewport, `isVersionAtLeast`.
**Tekshirilishi kerak:** initData validatsiya algoritmi **verbatim** (hozir xulosa), replay himoya → M43 → `REPORTS/missing_features.md`.
**Framework (Tier C):** rasmiy Web App SDK (`telegram-web-app.js`) — kod uchun.
