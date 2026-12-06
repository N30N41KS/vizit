const AI_API_URL = 'https://vizit-ai-backend.n30n41ks.workers.dev';
const CHAT_HISTORY_KEY = 'vizit_chat_history';
const CHAT_SESSION_KEY = 'chat_session_id';
const WELCOME_TEXT =
  'ctOS // AI_PROXY подключён. Спроси меня о навыках Ярослава, его проектах (AutoFix, HelpDesk на C#, Flutter-приложение, Telegram-боты, БД) или стажировке!';

document.addEventListener('DOMContentLoaded', () => {
  initIcons();
  initYear();
  initStarfield();
  initProjectFilters();
  initEmailCopy();
  initCtosTerminal();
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
          label.textContent = 'COPIED // zya1901@yandex.ru';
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

/* Live starfield + ctOS network mesh */
function initStarfield() {
  const canvas = document.getElementById('space-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const starCount = window.innerWidth < 640 ? 80 : 125;
  const stars = Array.from({ length: starCount }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.9 + 0.7,
    vx: Math.random() * 0.32 - 0.16,
    vy: Math.random() * 0.72 + 0.25,
    a: Math.random() * 0.7 + 0.25,
    accent: Math.random() > 0.72,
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
  const linkDist = 115;

  const draw = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);

    ctx.lineWidth = 0.75;
    for (let i = 0; i < stars.length; i++) {
      const a = stars[i];
      for (let j = i + 1; j < stars.length; j++) {
        const b = stars[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < linkDist) {
          const alpha = (1 - dist / linkDist) * 0.18;
          ctx.strokeStyle = `rgba(0, 229, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      if (pointer.x > 0) {
        const mdist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (mdist < 155) {
          const alpha = (1 - mdist / 155) * 0.36;
          ctx.strokeStyle = `rgba(0, 229, 255, ${alpha.toFixed(3)})`;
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
      ctx.fillStyle = st.accent ? '#00e5ff' : '#ffffff';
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
  const buttons = document.querySelectorAll('.ctos-filter-btn');
  const cards = document.querySelectorAll('.project-node');
  const counter = document.getElementById('visible-nodes-count');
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
        counter.textContent = String(visibleCount).padStart(2, '0');
      }
    });
  });
}

/* Interactive ctOS Terminal on contacts.html */
function initCtosTerminal() {
  const form = document.getElementById('ctos-terminal-form');
  const input = document.getElementById('ctos-terminal-input');
  const out = document.getElementById('ctos-terminal-out');
  if (!form || !input || !out) return;

  const commands = {
    help: [
      'AVAILABLE COMMANDS:',
      '  whoami    - профиль разработчика',
      '  skills    - стек технологий',
      '  projects  - список всех 10 узлов',
      '  contact   - каналы связи',
      '  clear     - очистить экран',
    ],
    whoami: [
      'TARGET: Зяблов Ярослав (N30N41KS)',
      'ROLE:   Студент КАИТ №20 (2 курс, ИСП) | Android & Fullstack',
      'OS:     Arch Linux',
      'LOC:    Москва, Россия',
      'STATUS: OPEN_TO_INTERNSHIP',
    ],
    skills: [
      'MOBILE:   Kotlin, Java, Android SDK, Flutter / Dart',
      'BACKEND:  Python (aiogram 3, GigaChat API), C# (WPF), Cloudflare Workers',
      'DATABASE: SQLite, PostgreSQL (PL/pgSQL)',
      'FRONTEND: JavaScript (ES6+), HTML5, CSS3, Tailwind, Telegram WebApp',
    ],
    projects: [
      '01 AutoFix (Java/Kotlin Android)',
      '02 HelpDesk (C# / WPF / SQL)',
      '03 chemp_android (Flutter / Dart)',
      '04 CPPK-BOT (Python / aiogram 3 / GigaChat)',
      '05 cppk-webapp (Telegram Mini App)',
      '06 android-labs (Kotlin AppWidgets)',
      '07 webcfgpc (PC Configurator Store)',
      '08 Saba (Interactive Research + Live Cloud)',
      '09 sitevolbor (Wrestling History SPA)',
      '10 OP_BD (PostgreSQL / PL/pgSQL Labs)',
    ],
    contact: [
      'TELEGRAM: https://t.me/N30N41Kz',
      'GITHUB:   https://github.com/N30N41KS',
      'EMAIL:    zya1901@yandex.ru',
    ],
  };

  const appendLine = (text, cls = 'text-slate-300') => {
    const div = document.createElement('div');
    div.className = `whitespace-pre-wrap ${cls}`;
    div.textContent = text;
    out.appendChild(div);
    out.scrollTop = out.scrollHeight;
  };

  const runCmd = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    appendLine(`root@ctos:~$ ${cmd}`, 'text-cyan-400');

    if (cmd === 'clear') {
      out.textContent = '';
      appendLine('ctOS_SHELL v2.04 // Введите "help" для списка команд.', 'text-slate-400');
      return;
    }

    const lines = commands[cmd];
    if (lines) {
      lines.forEach((line) => appendLine(line, 'text-slate-200'));
    } else {
      appendLine(`ERR: неизвестная команда "${cmd}". Введите "help".`, 'text-amber-400');
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    runCmd(input.value);
    input.value = '';
  });

  document.querySelectorAll('.terminal-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      runCmd(btn.dataset.cmd || '');
      input.focus();
    });
  });
}

/* Shared DedSec AI Proxy Chat across all pages */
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
      replyText = data.reply || (res.ok ? 'Пустой ответ от ИИ.' : 'Ошибка на сервере-посреднике.');
    } catch (e) {
      replyText = 'Сервер ИИ сейчас отдыхает. Попробуй чуть позже!';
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
    'self-start border border-cyan-500/30 bg-[#0b1320] p-3 typing-indicator';
  for (let i = 0; i < 3; i++) {
    loader.appendChild(document.createElement('span'));
  }
  return loader;
}

function appendMessageBubble(container, text, isUser) {
  const div = document.createElement('div');
  div.className = isUser
    ? 'self-end bg-cyan-400 text-slate-950 font-medium p-3 max-w-[85%] text-sm whitespace-pre-wrap break-words'
    : 'self-start border border-cyan-500/30 bg-[#0b1320] text-slate-200 p-3 max-w-[85%] text-sm whitespace-pre-wrap break-words';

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
    link.className = 'underline text-cyan-400 hover:text-cyan-300 break-all';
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
