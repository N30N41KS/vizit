# Персональный сайт-визитка с AI-ассистентом

Интерактивный сайт-портфолио ([демо на GitHub Pages](https://n30n41ks.github.io/vizit/)) с динамическим фоном, тёмной/светлой темой и AI-ассистентом.

## Архитектура
* **Frontend (`index.html`)** — статический сайт на HTML5, Tailwind CSS и Vanilla JS, размещённый на GitHub Pages.
* **Backend (`worker/src/worker.js`)** — serverless-прокси и админ-панель на **Cloudflare Workers + Cloudflare KV**:
  * Проксирует запросы к OpenRouter API (ключи хранятся в секретах Cloudflare, а не на клиенте).
  * Сохраняет историю диалогов по `sessionId` в Cloudflare KV.
  * Отслеживает ключевые слова (`стажировка`, `вакансия`, `offer` и др.) и отправляет уведомления в Telegram через Bot API.
  * Предоставляет защищённую админ-панель (`/admin`) с сессионной авторизацией и переводом сообщений.
  * Включает CORS-ограничение под `https://n30n41ks.github.io`, валидацию длины сообщений и rate limiting по IP.

## Быстрый деплой на Cloudflare Workers

### Вариант 1: Без установки Node.js (через браузер)
1. Зарегистрируйтесь / войдите в [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **KV** → создайте Namespace с именем `CHATS_KV`.
2. Перейдите в **Workers & Pages** → **Create** → **Create Worker** (например, `vizit-ai-backend`).
3. Нажмите **Edit code** и вставьте содержимое файла [`worker/src/worker.js`](worker/src/worker.js), затем нажмите **Deploy**.
4. В настройках Worker (**Settings → Bindings**) привяжите созданный KV Namespace с именем переменной **`CHATS_KV`**.
5. В **Settings → Variables and Secrets** добавьте секреты (тип *Secret*):
   * `OPENROUTER_API_KEY` — новый API-ключ OpenRouter
   * `ADMIN_PASSWORD` — надёжный пароль для входа в админ-панель
   * `TG_BOT_TOKEN` *(опционально)* — токен бота от `@BotFather`
   * `TG_CHAT_ID` *(опционально)* — ваш Telegram ID
   И обычные переменные (*Text*):
   * `ALLOWED_ORIGINS` = `https://n30n41ks.github.io`
   * `OPENROUTER_MODEL` = `google/gemma-4-26b-a4b-it:free`
6. Скопируйте выданный URL Worker (вида `https://vizit-ai-backend.<subdomain>.workers.dev`) и вставьте его в константу `AI_API_URL` в [`index.html`](index.html), после чего сделайте `git push` в репозиторий.

### Вариант 2: Через CLI (`wrangler`, если установлен Node.js 18+)
```bash
cd worker
npm install
npx wrangler login
npx wrangler kv namespace create CHATS_KV
# Вставьте полученный id в worker/wrangler.toml
npx wrangler secret put OPENROUTER_API_KEY
npx wrangler secret put ADMIN_PASSWORD
npx wrangler secret put TG_BOT_TOKEN
npx wrangler secret put TG_CHAT_ID
npx wrangler deploy
```

## Админ-панель
После деплоя панель управления диалогами доступна по адресу `https://<ваш-worker>.workers.dev/admin`.
