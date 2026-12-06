const AI_API_URL = 'https://vizit-ai-backend.n30n41ks.workers.dev';
const CHAT_HISTORY_KEY = 'vizit_chat_history';
const CHAT_SESSION_KEY = 'chat_session_id';
const WELCOME_TEXT =
  'Привет! Я AI-помощник Ярослава Зяблова (N30N41KS). Подскажу по 9 проектам на GitHub (AutoFix, HelpDesk, chemp_android, CPPK-BOT и др.), стеку технологий или стажировке.';

document.addEventListener('DOMContentLoaded', () => {
  initIcons();
  initYear();
  initStarfield();
  initProjectFilters();
  initEmailCopy();
  initCliShell();
  initChatWidget();
});

function initIcons() {
  try {
    if (window.lucide) lucide.createIcons();
  } catch (e) {}
}

function initYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

function initEmailCopy() {
  document.querySelectorAll('.copy-email-trigger').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = `${btn.dataset.user}@${btn.dataset.domain}`;
      const label = btn.querySelector('.copy-email-label');
      try {
        await navigator.clipboard.writeText(email);
        if (label) {
          const prev = label.textContent;
          label.textContent = 'Скопировано в буфер';
          setTimeout(() => {
            label.textContent = prev;
          }, 2400);
        }
      } catch (e) {}
      if (btn.dataset.mailto === 'true') {
        window.location.href = `mailto:${email}`;
      }
    });
  });
}

/* Calm live starfield background suited to Material Dark Clean */
function initStarfield() {
  const canvas = document.getElementById('space-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const starCount = window.innerWidth < 640 ? 65 : 110;
  const palette = ['#e3e3e3', '#c4c7c5', '#a8c7fa'];

  const stars = Array.from({ length: starCount }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.5 + 0.55,
    vx: Math.random() * 0.22 - 0.11,
    vy: Math.random() * 0.45 + 0.14,
    a: Math.random() * 0.55 + 0.2,
    color: palette[Math.floor(Math.random() * palette.length)],
  }));

  const pointer = { x: -9999, y: -9999 };
  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  });
  window.addEventListener('pointerleave', () => {
    pointer.x = -9999;
    pointer.y = -9999;
  });

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  window.addEventListener('resize', resize);
  resize();

  let animId = null;
  const linkDist = 105;

  const draw = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);

    ctx.lineWidth = 0.65;
    for (let i = 0; i < stars.length; i++) {
      const a = stars[i];
      for (let j = i + 1; j < stars.length; j++) {
        const b = stars[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < linkDist) {
          const alpha = (1 - dist / linkDist) * 0.11;
          ctx.strokeStyle = `rgba(168, 199, 250, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      if (pointer.x > 0) {
        const mdist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (mdist < 140) {
          const alpha = (1 - mdist / 140) * 0.25;
          ctx.strokeStyle = `rgba(168, 199, 250, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }
    }

    for (const st of stars) {
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fillStyle = st.color;
      ctx.globalAlpha = st.a;
      ctx.fill();

      if (!prefersReducedMotion) {
        st.y -= st.vy;
        st.x += st.vx;
        if (st.y < 0) {
          st.y = h;
          st.x = Math.random() * w;
        }
        if (st.x < 0) st.x = w;
        if (st.x > w) st.x = 0;
      }
    }
    ctx.globalAlpha = 1;

    if (!prefersReducedMotion && !document.hidden) {
      animId = requestAnimationFrame(draw);
    } else {
      animId = null;
    }
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && animId) {
      cancelAnimationFrame(animId);
      animId = null;
    } else if (!document.hidden && !prefersReducedMotion && !animId) {
      draw();
    }
  });

  draw();
}

/* Filter projects on projects.html */
function initProjectFilters() {
  const buttons = document.querySelectorAll('.filter-chip');
  const cards = document.querySelectorAll('.project-card');
  const counter = document.getElementById('visible-projects-count');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';
      buttons.forEach((b) => b.classList.toggle('active', b === btn));

      let visibleCount = 0;
      cards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const show = filter === 'all' || categories.includes(filter);
        card.classList.toggle('hidden', !show);
        if (show) visibleCount++;
      });

      if (counter) {
        counter.textContent = String(visibleCount);
      }
    });
  });
}

/* Interactive Shell on contacts.html */
function initCliShell() {
  const form = document.getElementById('cli-form');
  const input = document.getElementById('cli-input');
  const out = document.getElementById('cli-out');
  if (!form || !input || !out) return;

  const commands = {
    help: [
      'Команды:',
      '  whoami    — о разработчике',
      '  skills    — стек технологий',
      '  projects  — 9 проектов на GitHub',
      '  contact   — контакты',
      '  clear     — очистить вывод',
    ],
    whoami: [
      'Имя:     Зяблов Ярослав (N30N41KS)',
      'Учёба:   КАИТ №20, 2-й курс, ИСП',
      'Роль:    Android & Fullstack разработчик',
      'ОС:      Arch Linux',
      'Статус:  Открыт к стажировке и проектам',
    ],
    skills: [
      'Mobile:     Kotlin, Java, Android SDK, AppWidgets, Flutter / Dart',
      'Backend:    Python (aiogram 3, GigaChat API), C# (WPF), Cloudflare Workers',
      'Databases:  SQLite, PostgreSQL (PL/pgSQL)',
      'Frontend:   JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Telegram Mini Apps',
    ],
    projects: [
      '1. AutoFix — Android-приложение для автосервиса (Java/Kotlin, SQLite)',
      '2. chemp_android — мобильное приложение на Flutter / Dart',
      '3. android-labs — виджеты и модули Android (Kotlin)',
      '4. CPPK-BOT — Telegram-бот поддержки ж/д (Python, aiogram 3, GigaChat)',
      '5. cppk-webapp — Telegram Mini App со схемами маршрутов',
      '6. HelpDesk — тикет-система на C# (WPF / XAML)',
      '7. OP_BD — схемы и SQL-скрипты PostgreSQL (PL/pgSQL)',
      '8. CyberCore (webcfgpc) — магазин и конфигуратор ПК',
      '9. sitevolbor — информационный SPA по вольной борьбе',
    ],
    contact: [
      'Telegram: https://t.me/N30N41Kz',
      'GitHub:   https://github.com/N30N41KS',
      'Email:    zya1901@yandex.ru',
    ],
  };

  const appendLine = (text, cls = 'text-[#c4c7c5]') => {
    const div = document.createElement('div');
    div.className = `whitespace-pre-wrap ${cls}`;
    div.textContent = text;
    out.appendChild(div);
    out.scrollTop = out.scrollHeight;
  };

  const runCmd = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    appendLine(`$ ${cmd}`, 'text-[#a8c7fa]');

    if (cmd === 'clear') {
      out.textContent = '';
      appendLine('Введите команду или выберите одну из кнопок выше.', 'text-[#9aa0a6]');
      return;
    }

    const lines = commands[cmd];
    if (lines) {
      lines.forEach((line) => appendLine(line, 'text-[#e3e3e3]'));
    } else {
      appendLine(`Команда "${cmd}" не найдена. Введите help.`, 'text-amber-300');
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    runCmd(input.value);
    input.value = '';
  });

  document.querySelectorAll('.cli-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      runCmd(btn.dataset.cmd || '');
      input.focus();
    });
  });
}

/* Shared AI Assistant Chat Widget */
function initChatWidget() {
  const chatWindow = document.getElementById('ai-chat-window');
  const chatMessages = document.getElementById('ai-chat-messages');
  const chatInput = document.getElementById('ai-chat-input');
  const chatToggle = document.getElementById('ai-chat-toggle');
  const chatClose = document.getElementById('ai-chat-close');
  const chatReset = document.getElementById('ai-chat-reset');
  const chatForm = document.getElementById('ai-chat-form');
  const chatSubmit = document.getElementById('ai-chat-submit');
  const quickPromptsBox = document.getElementById('ai-quick-prompts');

  if (!chatWindow || !chatMessages || !chatInput || !chatToggle || !chatClose || !chatForm) {
    return;
  }

  let history = loadChatHistory();
  let isSending = false;

  const renderAllMessages = () => {
    chatMessages.textContent = '';
    appendMessageBubble(chatMessages, WELCOME_TEXT, false);
    for (const item of history) {
      appendMessageBubble(chatMessages, item.text, item.isUser);
    }
    if (quickPromptsBox) {
      quickPromptsBox.classList.toggle('hidden', history.length > 0);
    }
  };

  const openChat = () => {
    chatWindow.classList.remove('hidden');
    chatWindow.classList.add('flex');
    chatToggle.classList.add('hidden');
    chatInput.focus();
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  const closeChat = () => {
    chatWindow.classList.add('hidden');
    chatWindow.classList.remove('flex');
    chatToggle.classList.remove('hidden');
  };

  chatToggle.addEventListener('click', openChat);
  chatClose.addEventListener('click', closeChat);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !chatWindow.classList.contains('hidden')) {
      closeChat();
    }
  });

  if (chatReset) {
    chatReset.addEventListener('click', () => {
      if (isSending) return;
      history = [];
      saveChatHistory(history);
      localStorage.removeItem(CHAT_SESSION_KEY);
      renderAllMessages();
      chatInput.focus();
    });
  }

  const sendMessage = async (rawText) => {
    const text = rawText.trim();
    if (!text || isSending) return;

    isSending = true;
    if (chatSubmit) chatSubmit.disabled = true;
    if (quickPromptsBox) quickPromptsBox.classList.add('hidden');

    history.push({ text, isUser: true });
    saveChatHistory(history);
    appendMessageBubble(chatMessages, text, true);
    chatInput.value = '';

    const loader = createTypingLoader();
    chatMessages.appendChild(loader);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    const sessionId = getOrCreateSessionId();
    let replyText = '';

    try {
      const res = await fetch(AI_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, sessionId }),
      });
      const data = await res.json();
      replyText = data.reply || (res.ok ? 'Пустой ответ от ИИ.' : 'Ошибка на сервере.');
    } catch (e) {
      replyText = 'Сервер ИИ сейчас недоступен. Попробуйте чуть позже.';
    }

    loader.remove();
    history.push({ text: replyText, isUser: false });
    saveChatHistory(history);
    appendMessageBubble(chatMessages, replyText, false);

    isSending = false;
    if (chatSubmit) chatSubmit.disabled = false;
    chatInput.focus();
  };

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    sendMessage(chatInput.value);
  });

  document.querySelectorAll('.quick-prompt').forEach((btn) => {
    btn.addEventListener('click', () => {
      sendMessage(btn.dataset.prompt || btn.textContent || '');
    });
  });

  renderAllMessages();
}

function getOrCreateSessionId() {
  let sessionId = localStorage.getItem(CHAT_SESSION_KEY);
  if (!sessionId) {
    sessionId =
      window.crypto && crypto.randomUUID
        ? crypto.randomUUID()
        : `session_${Math.random().toString(36).slice(2)}_${Date.now()}`;
    localStorage.setItem(CHAT_SESSION_KEY, sessionId);
  }
  return sessionId;
}

function loadChatHistory() {
  try {
    const raw = sessionStorage.getItem(CHAT_HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.slice(-30) : [];
  } catch (e) {
    return [];
  }
}

function saveChatHistory(history) {
  try {
    sessionStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(history.slice(-30)));
  } catch (e) {}
}

function createTypingLoader() {
  const loader = document.createElement('div');
  loader.id = 'typing-indicator';
  loader.className =
    'self-start rounded-2xl border border-white/10 bg-[#1e232e] px-3.5 py-2.5 typing-indicator';
  for (let i = 0; i < 3; i++) {
    loader.appendChild(document.createElement('span'));
  }
  return loader;
}

function appendMessageBubble(container, text, isUser) {
  const div = document.createElement('div');
  div.className = isUser
    ? 'self-end rounded-2xl rounded-tr-sm bg-[#a8c7fa] text-[#062e6f] font-medium px-3.5 py-2.5 max-w-[85%] text-sm whitespace-pre-wrap break-words'
    : 'self-start rounded-2xl rounded-tl-sm border border-white/10 bg-[#1e232e] text-[#e3e3e3] px-3.5 py-2.5 max-w-[85%] text-sm whitespace-pre-wrap break-words';

  renderSafeTextWithLinks(div, String(text).replace(/\*/g, ''));
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function renderSafeTextWithLinks(targetEl, text) {
  const urlRegex = /(https?:\/\/[^\s<>"')]+)/g;
  let lastIndex = 0;

  for (const match of text.matchAll(urlRegex)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      targetEl.appendChild(document.createTextNode(text.slice(lastIndex, idx)));
    }

    const rawUrl = match[0];
    const cleanUrl = rawUrl.replace(/[.,!?;:]+$/, '');
    const trailing = rawUrl.slice(cleanUrl.length);

    const link = document.createElement('a');
    link.href = cleanUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'underline text-[#a8c7fa] hover:text-white break-all';
    link.textContent = cleanUrl;
    targetEl.appendChild(link);

    if (trailing) {
      targetEl.appendChild(document.createTextNode(trailing));
    }
    lastIndex = idx + rawUrl.length;
  }

  if (lastIndex < text.length) {
    targetEl.appendChild(document.createTextNode(text.slice(lastIndex)));
  }
}
