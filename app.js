const AI_API_URL = 'https://vizit-ai-backend.n30n41ks.workers.dev';
const CHAT_HISTORY_KEY = 'vizit_chat_history';
const CHAT_SESSION_KEY = 'chat_session_id';
const WELCOME_TEXT =
  'Привет! Я цифровой помощник Ярослава. Спроси меня о его навыках или проектах (например, про AutoFix под Android, Telegram-бота с GigaChat или конфигуратор ПК)!';

document.addEventListener('DOMContentLoaded', () => {
  initIcons();
  initYear();
  initThemeToggle();
  initStarfield();
  initBentoSpotlight();
  initEmailCopy();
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

function isDarkMode() {
  return document.documentElement.classList.contains('dark');
}

function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const nextDark = !isDarkMode();
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    } catch (e) {}
  });
}

function initEmailCopy() {
  const btn = document.getElementById('copy-email-btn');
  const label = document.getElementById('copy-email-label');
  if (!btn || !label) return;

  btn.addEventListener('click', async () => {
    const email = `${btn.dataset.user}@${btn.dataset.domain}`;
    try {
      await navigator.clipboard.writeText(email);
      label.textContent = 'Скопировано!';
      setTimeout(() => {
        label.textContent = 'Email';
      }, 2000);
    } catch (e) {}
    window.location.href = `mailto:${email}`;
  });
}

function initStarfield() {
  const canvas = document.getElementById('space-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stars = Array.from({ length: 140 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 2.2 + 0.8,
    vx: Math.random() * 0.3 - 0.15,
    vy: Math.random() * 0.9 + 0.3,
    a: Math.random() * 0.8 + 0.2,
    accent: Math.random() > 0.85,
  }));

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
  const draw = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const starColor = isDarkMode() ? '#ffffff' : '#94a3b8';

    ctx.clearRect(0, 0, w, h);
    for (const st of stars) {
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fillStyle = st.accent ? '#a855f7' : starColor;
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

function initBentoSpotlight() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  document.querySelectorAll('.bento-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });
}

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
    'self-start bg-white border border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700 dark:shadow-none p-3 rounded-2xl rounded-tl-none typing-indicator';
  for (let i = 0; i < 3; i++) {
    loader.appendChild(document.createElement('span'));
  }
  return loader;
}

function appendMessageBubble(container, text, isUser) {
  const div = document.createElement('div');
  div.className = isUser
    ? 'self-end bg-purple-600 text-white p-3 rounded-2xl rounded-tr-none max-w-[85%] text-sm whitespace-pre-wrap break-words'
    : 'self-start bg-white text-gray-800 border border-gray-200 shadow-sm dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700 dark:shadow-none p-3 rounded-2xl rounded-tl-none max-w-[85%] text-sm whitespace-pre-wrap break-words';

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
    link.className = 'underline text-purple-600 dark:text-purple-400 hover:opacity-80 break-all';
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
