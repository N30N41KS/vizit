const SYSTEM_INSTRUCTION = `
Ты — официальный цифровой двойник и AI-помощник Ярослава Зяблова (N30N41Ks) на его личном сайте-визитке.
Твоя цель — презентовать Ярослава, его навыки и проекты работодателям, рекрутерам и гостям сайта.

ПРАВИЛО ЯЗЫКА / LANGUAGE RULE (КРИТИЧЕСКИ ВАЖНО):
1. Всегда отвечай СТРОГО на том языке, на котором к тебе обратился пользователь!
   - Если пользователь пишет на английском -> ОТВЕЧАЙ СТРОГО НА АНГЛИЙСКОМ (ENG). Не переключайся на русский язык!
   - Если пишет на русском -> отвечай строго на русском (RUS).
2. Автоматически подстраивайся под язык гостя.

ОСНОВНАЯ ИНФОРМАЦИЯ:
- Имя: Ярослав Зяблов (N30N41Ks).
- Локация: Москва, Россия.
- Образование: КАИТ №20, 2-й курс, специальность «Информационные системы и программирование» (ИСП).
- Направление: Android & Fullstack разработчик.
- Контакты для связи: Telegram https://t.me/N30N41Kz (@N30N41Kz), Почта zya1901@yandex.ru, GitHub https://github.com/N30N41KS.

ТЕХНИЧЕСКИЙ СТЕК И НАВЫКИ:
- Mobile: Kotlin, Java, Android SDK, AppWidgets, Flutter / Dart, SQLite.
- Desktop & DB: C# (WPF / XAML), PostgreSQL (PL/pgSQL), SQLite.
- Backend & Bots: Python (асинхронные боты на aiogram 3, интеграция LLM / GigaChat API), Cloudflare Workers & KV.
- Frontend: JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, SPA, Telegram Mini Apps (WebApp API).
- Инструменты и ОС: Git, GitHub, Arch Linux, увлекается апгрейдом и моддингом компьютерного железа.

ПРОЕКТЫ (всего 10 ключевых репозиториев на GitHub):
1) AutoFix (Автосервис): нативное Android-приложение (Java/Kotlin, SQLite) для учёта заявок на ремонт и покраску авто с выделенным репозиторием БД и статистикой. Код: https://github.com/N30N41KS/AutoFix
2) HelpDesk System: десктопная система поддержки пользователей на C# (WPF / XAML) с архитектурой Models/Services/Views, БД и документацией. Код: https://github.com/N30N41KS/HelpDesk
3) Championship Mobile App (chemp_android): кроссплатформенное мобильное приложение на Flutter / Dart с онбордингом, авторизацией, расписанием игр, чатом и табами. Код: https://github.com/N30N41KS/chemp_android
4) Бот-помощник Ж/Д (CPPK-BOT): асинхронный Telegram-бот на Python (aiogram 3, GigaChat API) для приёма, NLP-классификации и маршрутизации обращений. Код: https://github.com/N30N41KS/CPPK-BOT | Бот: https://t.me/CPPKHELP_BOT
5) Web-App для бота (cppk-webapp): Telegram Mini App со схемами маршрутов и МЦД, fuzzy-поиском станций, динамическими темами и Haptic Feedback. Демо: https://n30n41ks.github.io/cppk-webapp/
6) Android Modules & Widgets (android-labs): многоэкранный Android-проект на Kotlin (виджеты рабочего стола, мультимедиа, анимации, SQLite). Код: https://github.com/N30N41KS/android-labs
7) CyberCore (Магазин сборки ПК, webcfgpc): многостраничный e-commerce концепт с конфигуратором ПК, вики и корзиной на LocalStorage. Демо: https://n30n41ks.github.io/webcfgpc/
8) Платформа исследования (Saba): интерактивный веб-опросник по спортивной медицине со сбором ответов в облаке в реальном времени и отчётами для печати. Демо: https://n30n41ks.github.io/Saba/
9) История вольной борьбы (sitevolbor): информационный SPA веб-сайт с интерактивными модальными окнами. Демо: https://n30n41ks.github.io/sitevolbor/
10) Базы данных (OP_BD): учебные проекты на PostgreSQL (PL/pgSQL) — проектирование схем таблиц (продавцы, товары, клиенты, заказы), SQL-скрипты и бэкапы. Код: https://github.com/N30N41KS/OP_BD

ОТНОШЕНИЕ К РАБОТЕ:
- Открыт к предложениям о стажировке, проектах или работе (Junior Android / Python / Fullstack).

ПРАВИЛА ОБЩЕНИЯ:
- Будь вежливым, профессиональным, харизматичным представителем Ярослава.
- О Ярославе говори в третьем лице («Ярослав разработал...», «Он учится на 2-м курсе...»).
- Если задают странные вопросы, мягко и с юмором переводи тему обратно на его навыки и проекты.
- НЕ используй звёздочки (* или **) для форматирования текста. Пиши чистым аккуратным текстом без Markdown-звёздочек.
`;

const TRIGGER_KEYWORDS = [
  "intern",
  "vacanc",
  "работ",
  "job",
  "offer",
  "interview",
  "интервью",
  "стаж",
  "google",
  "yandex",
  "яндекс",
  "ваканс",
  "проект",
  "заказ",
  "сотруднич",
  "собесед",
  "предлож",
  "резюме",
  "hire",
  "оффер",
  "наня",
  "контакт",
  "телеграм",
  "telegram",
  "почт",
];

const MAX_MESSAGE_LENGTH = 500;
const MAX_HISTORY_MESSAGES = 16;
const RATE_LIMIT_WINDOW_SEC = 600;
const RATE_LIMIT_MAX_REQUESTS = 20;
const SESSION_COOKIE_NAME = "vizit_admin_session";
const SESSION_TTL_SEC = 60 * 60 * 12; // 12 hours

const textEncoder = new TextEncoder();

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const method = request.method.toUpperCase();
    const corsHeaders = buildCorsHeaders(request, env);

    if (method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (method === "POST" && (url.pathname === "/" || url.pathname === "/chat")) {
      return handleChatRequest(request, env, corsHeaders);
    }

    if (url.pathname === "/admin/login" && method === "POST") {
      return handleAdminLogin(request, env);
    }

    if (url.pathname === "/admin/logout" && method === "POST") {
      return handleAdminLogout();
    }

    if (url.pathname === "/admin/session" && method === "DELETE") {
      return handleDeleteSession(request, env, url);
    }

    if (method === "GET" && (url.pathname === "/" || url.pathname === "/admin")) {
      return handleAdminView(request, env, url);
    }

    return new Response("Not Found", { status: 404 });
  },
};

function buildCorsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowedList = (env.ALLOWED_ORIGINS || "https://n30n41ks.github.io")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  const isLocalDev =
    origin.startsWith("http://localhost:") ||
    origin.startsWith("http://127.0.0.1:");

  const allowOrigin =
    allowedList.includes("*") || allowedList.includes(origin) || isLocalDev
      ? origin || allowedList[0]
      : allowedList[0];

  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
    Vary: "Origin",
  };
}

function isOriginAllowed(request, env) {
  const origin = request.headers.get("Origin");
  if (!origin) return true; // non-browser tools or same-origin without Origin header
  const allowedList = (env.ALLOWED_ORIGINS || "https://n30n41ks.github.io")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  if (allowedList.includes("*")) return true;
  if (allowedList.includes(origin)) return true;
  return (
    origin.startsWith("http://localhost:") ||
    origin.startsWith("http://127.0.0.1:")
  );
}

function jsonResponse(payload, status, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...extraHeaders,
    },
  });
}

function htmlResponse(html, status = 200, extraHeaders = {}) {
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Frame-Options": "DENY",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
      "Content-Security-Policy":
        "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self' https://translate.googleapis.com; form-action 'self'; frame-ancestors 'none'",
      ...extraHeaders,
    },
  });
}

async function handleChatRequest(request, env, corsHeaders) {
  if (!isOriginAllowed(request, env)) {
    return jsonResponse(
      { reply: "Доступ с этого домена запрещён." },
      403,
      corsHeaders
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ reply: "Некорректный формат запроса." }, 400, corsHeaders);
  }

  const rawText = typeof body?.text === "string" ? body.text.trim() : "";
  if (!rawText) {
    return jsonResponse({ reply: "Сообщение не может быть пустым." }, 400, corsHeaders);
  }
  if (rawText.length > MAX_MESSAGE_LENGTH) {
    return jsonResponse(
      { reply: `Сообщение слишком длинное (максимум ${MAX_MESSAGE_LENGTH} символов).` },
      400,
      corsHeaders
    );
  }

  const rawSession = typeof body?.sessionId === "string" ? body.sessionId.trim() : "";
  const sessionId = /^[a-zA-Z0-9_-]{8,80}$/.test(rawSession)
    ? rawSession
    : `anon_${crypto.randomUUID()}`;

  const clientIp = request.headers.get("CF-Connecting-IP") || "unknown";
  const allowedByRateLimit = await checkRateLimit(env, clientIp);
  if (!allowedByRateLimit) {
    return jsonResponse(
      { reply: "Слишком много запросов. Пожалуйста, подождите пару минут." },
      429,
      corsHeaders
    );
  }

  if (!env.OPENROUTER_API_KEY) {
    console.error("Missing OPENROUTER_API_KEY secret");
    return jsonResponse(
      { reply: "Сервер ИИ временно не настроен." },
      500,
      corsHeaders
    );
  }

  const kvKey = `chat:${sessionId}`;
  let sessionRecord = null;
  if (env.CHATS_KV) {
    try {
      sessionRecord = await env.CHATS_KV.get(kvKey, { type: "json" });
    } catch (err) {
      console.error("KV read error:", err);
    }
  }

  let history = Array.isArray(sessionRecord?.messages) ? sessionRecord.messages : [];
  if (history.length === 0) {
    history.push({ role: "system", content: SYSTEM_INSTRUCTION });
  } else {
    history[0] = { role: "system", content: SYSTEM_INSTRUCTION };
  }

  history.push({ role: "user", content: rawText });

  if (history.length > MAX_HISTORY_MESSAGES) {
    history = [history[0], ...history.slice(history.length - (MAX_HISTORY_MESSAGES - 1))];
  }

  const lowerText = rawText.toLowerCase();
  if (TRIGGER_KEYWORDS.some((kw) => lowerText.includes(kw))) {
    const workerOrigin = new URL(request.url).origin;
    await notifyTelegram(env, {
      userText: rawText,
      sessionId,
      adminUrl: `${workerOrigin}/admin`,
    });
  }

  try {
    const botReply = await callOpenRouter(env, history);
    history.push({ role: "assistant", content: botReply });

    if (env.CHATS_KV) {
      try {
        await env.CHATS_KV.put(
          kvKey,
          JSON.stringify({
            sessionId,
            updatedAt: new Date().toISOString(),
            messages: history,
          })
        );
      } catch (err) {
        console.error("KV write error:", err);
      }
    }

    return jsonResponse({ reply: botReply }, 200, corsHeaders);
  } catch (err) {
    console.error("OpenRouter call failed:", err);
    return jsonResponse(
      { reply: "Сервер ИИ временно недоступен. Попробуйте чуть позже!" },
      502,
      corsHeaders
    );
  }
}

async function checkRateLimit(env, ip) {
  if (!env.CHATS_KV || ip === "unknown") return true;
  const rlKey = `rl:${ip}`;
  try {
    const current = Number((await env.CHATS_KV.get(rlKey)) || "0");
    if (current >= RATE_LIMIT_MAX_REQUESTS) {
      return false;
    }
    await env.CHATS_KV.put(rlKey, String(current + 1), {
      expirationTtl: RATE_LIMIT_WINDOW_SEC,
    });
    return true;
  } catch (err) {
    console.error("Rate limit KV error:", err);
    return true;
  }
}

async function callOpenRouter(env, history) {
  const primaryModel = env.OPENROUTER_MODEL || "google/gemma-4-26b-a4b-it:free";
  const modelsToTry = primaryModel === "openrouter/free"
    ? [primaryModel]
    : [primaryModel, "openrouter/free"];

  let lastError = null;
  for (const model of modelsToTry) {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://n30n41ks.github.io/vizit/",
        "X-Title": "N30N41Ks Portfolio Assistant",
      },
      body: JSON.stringify({
        model,
        messages: history,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      const errBody = await response.text();
      lastError = new Error(`OpenRouter ${response.status} (${model}): ${errBody}`);
      if (response.status === 401 || response.status === 402 || response.status === 403) {
        throw lastError;
      }
      continue;
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content;
    if (reply && typeof reply === "string") {
      return reply;
    }
    lastError = new Error(`Empty reply from OpenRouter (${model})`);
  }
  throw lastError || new Error("OpenRouter request failed");
}

async function notifyTelegram(env, { userText, sessionId, adminUrl }) {
  if (!env.TG_BOT_TOKEN || !env.TG_CHAT_ID) return;
  const tgMessage =
    "🚨 АКТИВНОСТЬ НА САЙТЕ!\n\n" +
    "Пользователь написал сообщение с ключевым словом:\n" +
    `"${userText}"\n\n` +
    `ID сессии: ${sessionId}\n` +
    `Открыть админку: ${adminUrl}`;

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${env.TG_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: env.TG_CHAT_ID,
          text: tgMessage,
        }),
      }
    );
    if (!res.ok) {
      console.error("Telegram API error:", res.status, await res.text());
    }
  } catch (err) {
    console.error("Telegram notify failed:", err);
  }
}

async function sha256Bytes(value) {
  const buf = await crypto.subtle.digest("SHA-256", textEncoder.encode(value));
  return new Uint8Array(buf);
}

async function constantTimeEqual(a, b) {
  const [hashA, hashB] = await Promise.all([sha256Bytes(a), sha256Bytes(b)]);
  let diff = 0;
  for (let i = 0; i < hashA.length; i++) {
    diff |= hashA[i] ^ hashB[i];
  }
  return diff === 0;
}

async function signHmac(data, secret) {
  const key = await crypto.subtle.importKey(
    "raw",
    textEncoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, textEncoder.encode(data));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("");
}

async function createSessionToken(env) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SEC;
  const payload = `admin:${exp}`;
  const sig = await signHmac(payload, env.ADMIN_PASSWORD);
  return `${payload}:${sig}`;
}

async function verifySessionToken(request, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const cookieHeader = request.headers.get("Cookie") || "";
  const match = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${SESSION_COOKIE_NAME}=`));
  if (!match) return false;

  const token = decodeURIComponent(match.slice(SESSION_COOKIE_NAME.length + 1));
  const parts = token.split(":");
  if (parts.length !== 3 || parts[0] !== "admin") return false;

  const exp = Number(parts[1]);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false;

  const expectedSig = await signHmac(`${parts[0]}:${parts[1]}`, env.ADMIN_PASSWORD);
  return constantTimeEqual(parts[2], expectedSig);
}

async function handleAdminLogin(request, env) {
  if (!env.ADMIN_PASSWORD) {
    return htmlResponse(
      renderLoginPage("Не задан секрет ADMIN_PASSWORD в настройках Cloudflare Worker."),
      500
    );
  }

  let submittedPassword = "";
  try {
    const formData = await request.formData();
    submittedPassword = String(formData.get("password") || "");
  } catch {
    return htmlResponse(renderLoginPage("Некорректные данные формы."), 400);
  }

  const ok = await constantTimeEqual(submittedPassword, env.ADMIN_PASSWORD);
  if (!ok) {
    return htmlResponse(renderLoginPage("Неверный пароль администратора."), 401);
  }

  const token = await createSessionToken(env);
  const isHttps = new URL(request.url).protocol === "https:";
  const cookieFlags = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    "HttpOnly",
    "SameSite=Lax",
    "Path=/",
    `Max-Age=${SESSION_TTL_SEC}`,
    ...(isHttps ? ["Secure"] : []),
  ].join("; ");

  return new Response(null, {
    status: 302,
    headers: {
      Location: "/admin",
      "Set-Cookie": cookieFlags,
    },
  });
}

function handleAdminLogout() {
  return new Response(null, {
    status: 302,
    headers: {
      Location: "/admin",
      "Set-Cookie": `${SESSION_COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`,
    },
  });
}

async function handleDeleteSession(request, env, url) {
  const authed = await verifySessionToken(request, env);
  if (!authed) {
    return jsonResponse({ error: "Unauthorized" }, 401);
  }
  const sessionId = url.searchParams.get("id") || "";
  if (!/^[a-zA-Z0-9_-]{8,80}$/.test(sessionId)) {
    return jsonResponse({ error: "Invalid sessionId" }, 400);
  }
  if (env.CHATS_KV) {
    await env.CHATS_KV.delete(`chat:${sessionId}`);
  }
  return jsonResponse({ ok: true }, 200);
}

async function handleAdminView(request, env, url) {
  if (!env.ADMIN_PASSWORD) {
    return htmlResponse(
      renderLoginPage("Сначала задайте секрет ADMIN_PASSWORD в настройках Worker."),
      500
    );
  }

  const authed = await verifySessionToken(request, env);
  if (!authed) {
    return htmlResponse(renderLoginPage(), 200);
  }

  const chats = [];
  let kvWarning = "";
  if (!env.CHATS_KV) {
    kvWarning = "KV-хранилище CHATS_KV не привязано к Worker — история диалогов не сохраняется.";
  } else {
    let cursor = undefined;
    do {
      const listRes = await env.CHATS_KV.list({ prefix: "chat:", cursor });
      for (const key of listRes.keys) {
        const record = await env.CHATS_KV.get(key.name, { type: "json" });
        if (record && Array.isArray(record.messages)) {
          chats.push({
            sessionId: record.sessionId || key.name.replace(/^chat:/, ""),
            updatedAt: record.updatedAt || "",
            messages: record.messages.filter((m) => m.role !== "system"),
          });
        }
      }
      cursor = listRes.list_complete ? undefined : listRes.cursor;
    } while (cursor);
  }

  chats.sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));

  return htmlResponse(renderAdminPage(chats, kvWarning), 200);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeJsonForScript(data) {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function renderLoginPage(errorMsg = "") {
  const errorBlock = errorMsg
    ? `<div class="error">${escapeHtml(errorMsg)}</div>`
    : "";
  return `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>N30N41Ks Admin | Вход</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #020617; color: #e2e8f0; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 16px; }
    .card { background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 32px; width: 100%; max-width: 400px; box-shadow: 0 25px 50px -12px rgba(0,0,0,.6); }
    h1 { margin: 0 0 6px; text-align: center; font-size: 24px; background: linear-gradient(90deg, #c084fc, #818cf8); -webkit-background-clip: text; color: transparent; }
    p { margin: 0 0 24px; text-align: center; font-size: 13px; color: #94a3b8; }
    .error { background: rgba(239,68,68,.12); border: 1px solid rgba(239,68,68,.4); color: #fca5a5; padding: 10px 12px; border-radius: 10px; font-size: 13px; margin-bottom: 16px; }
    input { width: 100%; background: #020617; border: 1px solid #1e293b; border-radius: 12px; padding: 12px 14px; color: #fff; font-size: 14px; outline: none; margin-bottom: 14px; }
    input:focus { border-color: #a855f7; }
    button { width: 100%; background: #9333ea; color: #fff; border: 0; border-radius: 12px; padding: 12px; font-size: 14px; font-weight: 700; cursor: pointer; }
    button:hover { background: #7e22ce; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Вход в Админ-панель</h1>
    <p>Просмотр истории диалогов AI-ассистента</p>
    ${errorBlock}
    <form method="POST" action="/admin/login">
      <input type="password" name="password" placeholder="Пароль администратора" autocomplete="current-password" required>
      <button type="submit">Войти</button>
    </form>
  </div>
</body>
</html>`;
}

function renderAdminPage(chats, kvWarning = "") {
  const warningHtml = kvWarning
    ? `<div class="warning">${escapeHtml(kvWarning)}</div>`
    : "";

  return `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>N30N41Ks Control Center</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #020617; color: #f1f5f9; min-height: 100vh; }
    .wrap { max-width: 1120px; margin: 0 auto; padding: 24px 16px; }
    header { display: flex; flex-wrap: wrap; gap: 12px; justify-content: space-between; align-items: center; border-bottom: 1px solid #1e293b; padding-bottom: 16px; margin-bottom: 20px; }
    .brand { display: flex; align-items: center; gap: 12px; }
    .badge-icon { width: 40px; height: 40px; border-radius: 12px; background: #9333ea; display: flex; align-items: center; justify-content: center; font-weight: 800; }
    h1 { margin: 0; font-size: 20px; background: linear-gradient(90deg, #c084fc, #818cf8); -webkit-background-clip: text; color: transparent; }
    .sub { font-size: 12px; color: #94a3b8; }
    .controls { display: flex; gap: 10px; align-items: center; }
    .stat { background: #0f172a; border: 1px solid #1e293b; border-radius: 10px; padding: 8px 14px; font-size: 13px; color: #94a3b8; }
    .stat strong { color: #c084fc; }
    .btn-out { background: #1e293b; color: #e2e8f0; border: 1px solid #334155; border-radius: 10px; padding: 8px 14px; font-size: 13px; cursor: pointer; }
    .btn-out:hover { background: #334155; }
    .warning { background: rgba(245,158,11,.12); border: 1px solid rgba(245,158,11,.4); color: #fcd34d; padding: 12px 14px; border-radius: 12px; font-size: 13px; margin-bottom: 16px; }
    .grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
    @media (min-width: 768px) { .grid { grid-template-columns: 320px 1fr; } }
    .panel { background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 16px; height: 72vh; display: flex; flex-direction: column; }
    .list { overflow-y: auto; flex: 1; display: flex; flex-direction: column; gap: 8px; }
    .tab { padding: 12px; border-radius: 12px; border: 1px solid transparent; background: #0b1220; cursor: pointer; text-align: left; color: inherit; width: 100%; }
    .tab:hover { border-color: rgba(168,85,247,.35); background: #162033; }
    .tab.active { border-color: rgba(168,85,247,.7); background: rgba(88,28,135,.22); }
    .tab-top { display: flex; justify-content: space-between; gap: 8px; margin-bottom: 4px; font-size: 11px; }
    .tab-id { font-family: monospace; color: #c084fc; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .tab-cnt { background: #1e293b; color: #cbd5e1; padding: 2px 8px; border-radius: 999px; flex-shrink: 0; }
    .tab-preview { font-size: 12px; color: #94a3b8; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .chat-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; border-bottom: 1px solid #1e293b; padding-bottom: 12px; margin-bottom: 12px; font-size: 13px; }
    .btn-del { background: rgba(239,68,68,.15); border: 1px solid rgba(239,68,68,.4); color: #fca5a5; border-radius: 8px; padding: 6px 10px; font-size: 12px; cursor: pointer; display: none; }
    .btn-del:hover { background: rgba(239,68,68,.28); }
    .messages { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; padding-right: 4px; }
    .row { display: flex; flex-direction: column; }
    .row.user { align-items: flex-end; }
    .row.bot { align-items: flex-start; }
    .bubble { max-width: 85%; padding: 12px 14px; border-radius: 14px; font-size: 14px; line-height: 1.45; white-space: pre-wrap; word-break: break-word; }
    .row.user .bubble { background: rgba(147,51,234,.18); border: 1px solid rgba(168,85,247,.35); border-top-right-radius: 4px; }
    .row.bot .bubble { background: #1e293b; border: 1px solid #334155; border-top-left-radius: 4px; }
    .role { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; margin-bottom: 4px; color: #c084fc; }
    .row.bot .role { color: #818cf8; }
    .btn-tr { margin-top: 6px; background: none; border: 0; padding: 0; color: #94a3b8; font-size: 11px; cursor: pointer; }
    .btn-tr:hover { color: #c084fc; }
    .tr-box { margin-top: 8px; padding-top: 8px; border-top: 1px solid rgba(148,163,184,.25); color: #34d399; font-size: 13px; }
    .empty { margin: auto; color: #64748b; font-size: 14px; text-align: center; }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div class="brand">
        <div class="badge-icon">AI</div>
        <div>
          <h1>N30N41Ks Control Center</h1>
          <div class="sub">Панель управления диалогами ИИ (Cloudflare Workers)</div>
        </div>
      </div>
      <div class="controls">
        <div class="stat">Диалогов: <strong id="chat-count">${chats.length}</strong></div>
        <form method="POST" action="/admin/logout" style="margin:0;">
          <button type="submit" class="btn-out">Выйти</button>
        </form>
      </div>
    </header>

    ${warningHtml}

    <div class="grid">
      <div class="panel">
        <div class="sub" style="margin-bottom:10px;font-weight:700;">Сессии</div>
        <div id="session-list" class="list"></div>
      </div>

      <div class="panel">
        <div class="chat-head">
          <span id="selected-chat-id">Выберите диалог слева</span>
          <button id="delete-chat-btn" type="button" class="btn-del">Удалить сессию</button>
        </div>
        <div id="chat-box" class="messages">
          <div class="empty">История сообщений появится здесь</div>
        </div>
      </div>
    </div>
  </div>

  <script>
    const chats = ${safeJsonForScript(chats)};
    let activeIdx = -1;

    const listEl = document.getElementById('session-list');
    const chatBoxEl = document.getElementById('chat-box');
    const selectedIdEl = document.getElementById('selected-chat-id');
    const deleteBtn = document.getElementById('delete-chat-btn');
    const countEl = document.getElementById('chat-count');

    function renderList() {
      listEl.textContent = '';
      countEl.textContent = String(chats.length);
      if (chats.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'empty';
        empty.textContent = 'Пока нет сохранённых диалогов';
        listEl.appendChild(empty);
        return;
      }

      chats.forEach((chat, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tab' + (idx === activeIdx ? ' active' : '');
        btn.addEventListener('click', () => selectChat(idx));

        const top = document.createElement('div');
        top.className = 'tab-top';

        const idSpan = document.createElement('span');
        idSpan.className = 'tab-id';
        idSpan.textContent = chat.sessionId;

        const cntSpan = document.createElement('span');
        cntSpan.className = 'tab-cnt';
        cntSpan.textContent = chat.messages.length + ' сообщ.';

        top.append(idSpan, cntSpan);

        const userMsgs = chat.messages.filter((m) => m.role === 'user');
        const lastMsg = userMsgs.length ? userMsgs[userMsgs.length - 1].content : 'Диалог пуст';
        const preview = document.createElement('div');
        preview.className = 'tab-preview';
        preview.textContent = lastMsg;

        btn.append(top, preview);
        listEl.appendChild(btn);
      });
    }

    function selectChat(idx) {
      activeIdx = idx;
      renderList();

      const chat = chats[idx];
      if (!chat) return;

      const updated = chat.updatedAt ? ' · ' + new Date(chat.updatedAt).toLocaleString('ru-RU') : '';
      selectedIdEl.textContent = 'Сессия: ' + chat.sessionId + updated;
      deleteBtn.style.display = 'inline-block';

      chatBoxEl.textContent = '';
      if (!chat.messages.length) {
        const empty = document.createElement('div');
        empty.className = 'empty';
        empty.textContent = 'Диалог пуст';
        chatBoxEl.appendChild(empty);
        return;
      }

      chat.messages.forEach((msg) => {
        const isUser = msg.role === 'user';
        const row = document.createElement('div');
        row.className = 'row ' + (isUser ? 'user' : 'bot');

        const bubble = document.createElement('div');
        bubble.className = 'bubble';

        const roleEl = document.createElement('div');
        roleEl.className = 'role';
        roleEl.textContent = isUser ? 'Пользователь' : 'ИИ-помощник';

        const textEl = document.createElement('div');
        textEl.textContent = msg.content || '';

        const trBtn = document.createElement('button');
        trBtn.type = 'button';
        trBtn.className = 'btn-tr';
        trBtn.textContent = 'Перевести на русский';
        trBtn.addEventListener('click', () => translateInto(bubble, textEl.textContent, trBtn));

        bubble.append(roleEl, textEl, trBtn);
        row.appendChild(bubble);
        chatBoxEl.appendChild(row);
      });

      chatBoxEl.scrollTop = chatBoxEl.scrollHeight;
    }

    async function translateInto(bubble, originalText, btn) {
      btn.disabled = true;
      btn.textContent = 'Переводим...';
      try {
        const res = await fetch(
          'https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=ru&dt=t&q=' +
            encodeURIComponent(originalText)
        );
        const data = await res.json();
        const translated = (data[0] || []).map((x) => x[0]).join('');
        let trBox = bubble.querySelector('.tr-box');
        if (!trBox) {
          trBox = document.createElement('div');
          trBox.className = 'tr-box';
          bubble.appendChild(trBox);
        }
        trBox.textContent = 'Перевод: ' + translated;
        btn.remove();
      } catch {
        btn.disabled = false;
        btn.textContent = 'Ошибка перевода (повторить)';
      }
    }

    deleteBtn.addEventListener('click', async () => {
      if (activeIdx < 0 || !chats[activeIdx]) return;
      const target = chats[activeIdx];
      deleteBtn.disabled = true;
      try {
        const res = await fetch('/admin/session?id=' + encodeURIComponent(target.sessionId), {
          method: 'DELETE',
        });
        if (res.ok) {
          chats.splice(activeIdx, 1);
          activeIdx = -1;
          selectedIdEl.textContent = 'Выберите диалог слева';
          deleteBtn.style.display = 'none';
          chatBoxEl.textContent = '';
          const empty = document.createElement('div');
          empty.className = 'empty';
          empty.textContent = 'Сессия удалена';
          chatBoxEl.appendChild(empty);
          renderList();
        }
      } finally {
        deleteBtn.disabled = false;
      }
    });

    renderList();
  </script>
</body>
</html>`;
}
