const AI_API_URL = 'https://vizit-ai-backend.n30n41ks.workers.dev';
const CHAT_HISTORY_KEY = 'vizit_chat_history';
const CHAT_SESSION_KEY = 'chat_session_id';
const STAR_MODE_KEY = 'vizit_star_mode';
const WELCOME_TEXT =
  'Привет! Я цифровой помощник Ярослава. Спроси меня о его навыках или проектах (например, про AutoFix под Android, Telegram-бота с GigaChat, HelpDesk на C# или Flutter-приложение)!';

const PROJECTS_DATA = {
  autofix: {
    category: 'Android · Java',
    title: 'AutoFix — Учёт заявок автосервиса',
    summary:
      'Нативное Android-приложение (API 24+) для оперативного учёта заявок на слесарный ремонт и малярные работы с локальным хранением в SQLite.',
    highlights: [
      'Собственный репозиторий поверх SQLiteOpenHelper для работы с заявками',
      'Главный экран MainActivity с динамическими часами, таблицами активных заказов (ремонт/покраска) и сортировкой по дате и алфавиту',
      'Отдельные экраны создания и учёта заявок (Multi-Activity UI)',
    ],
    tags: ['Java', 'Android SDK', 'SQLite', 'Multi-Activity'],
    repoUrl: 'https://github.com/N30N41KS/AutoFix',
  },
  'cppk-bot': {
    category: 'Python · Telegram + LLM',
    title: 'CPPK-BOT — Бот поддержки пользователей',
    summary:
      'Асинхронный Telegram-бот автоматизации обращений с приёмом данных из Telegram WebApp и интеллектуальной классификацией текста через GigaChat API.',
    highlights: [
      'Обработка входящих обращений из мини-приложения (Telegram WebApp)',
      'NLP-анализ текста обращения через GigaChat SDK: определение категории и приоритета',
      'Автоматическая маршрутизация заявок по тематическим группам в Telegram',
    ],
    tags: ['Python 3.10+', 'aiogram 3', 'GigaChat API', 'Telegram WebApp'],
    repoUrl: 'https://github.com/N30N41KS/CPPK-BOT',
    demoUrl: 'https://t.me/CPPKHELP_BOT',
    demoLabel: 'Открыть @CPPKHELP_BOT',
  },
  'cppk-webapp': {
    category: 'Telegram Mini App',
    title: 'CPPK WebApp — Интерфейс оформления обращений',
    summary:
      'Веб-интерфейс для Telegram-бота техподдержки на базе Telegram WebApp API: адаптивная форма заявки, схемы маршрутов и отправка данных обратно в чат.',
    highlights: [
      'Адаптивная форма оформления обращения под мобильный и десктопный Telegram',
      'Валидация полей перед отправкой и отклик Haptic Feedback',
      'Передача сформированного обращения боту через Telegram.WebApp.sendData',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Telegram WebApp API'],
    repoUrl: 'https://github.com/N30N41KS/cppk-webapp',
    demoUrl: 'https://n30n41ks.github.io/cppk-webapp/',
    demoLabel: 'Открыть сайт',
    previewUrl: 'https://n30n41ks.github.io/cppk-webapp/',
  },
  helpdesk: {
    category: 'Desktop · C# / WPF',
    title: 'HelpDesk — Система техподдержки',
    summary:
      'Десктопное приложение на C# (WPF / XAML) для организации работы технической поддержки пользователей с подключённой базой данных.',
    highlights: [
      'Структурированная архитектура приложения со слоями Models, Services и Views',
      'Пользовательский интерфейс на XAML в составе WPF-проекта',
      'В репозитории приложены скрипты/база данных и техническая документация',
    ],
    tags: ['C#', 'WPF', 'XAML', 'База данных'],
    repoUrl: 'https://github.com/N30N41KS/HelpDesk',
  },
  'chemp-android': {
    category: 'Mobile · Flutter / Dart',
    title: 'Championship Mobile (chemp_android)',
    summary:
      'Кроссплатформенное мобильное приложение чемпионата на Flutter и Dart с авторизацией, расписанием игр и экраном чата.',
    highlights: [
      'Экраны splash_screen, onboarding_screen, login_screen и create_account_screen',
      'Навигация через main_shell и вкладки (tabs), расписание игр (schedule_game_screen)',
      'Экран чата (chat_screen) и единое управление состоянием в app_state.dart',
    ],
    tags: ['Flutter', 'Dart', 'Mobile UI'],
    repoUrl: 'https://github.com/N30N41KS/chemp_android',
  },
  'android-labs': {
    category: 'Android · Kotlin',
    title: 'Android Labs (1–15) — Учебные модули и виджеты',
    summary:
      'Многоэкранный Android-проект на Kotlin со сквозной навигацией с главного экрана (MainActivity), охватывающий 15 практических работ.',
    highlights: [
      'Сквозная навигация между экранами работ (MainActivity → тематические Activity)',
      'Кастомные адаптеры и списки (Lab5Activity, MyAdapter), стили, темы и анимации',
      'Виджеты рабочего стола (AppWidgets), мультимедиа и работа с SQLite',
    ],
    tags: ['Kotlin', 'Android SDK', 'AppWidgets', 'SQLite'],
    repoUrl: 'https://github.com/N30N41KS/android-labs',
  },
  webcfgpc: {
    category: 'Web · JavaScript',
    title: 'WebCfgPC — Конфигуратор и каталог ПК',
    summary:
      'Многостраничный веб-интерфейс для подбора комплектующих, динамической сборки системного блока и расчёта стоимости.',
    highlights: [
      'Интерактивный конфигуратор компонентов (config.html) с подбором совместимой сборки',
      'Каталог с карточками комплектующих, фильтрацией и базой знаний FAQ / Wiki',
      'Клиентский расчёт стоимости и сохранение состояния корзины в LocalStorage',
    ],
    tags: ['HTML5', 'CSS3', 'Vanilla JS', 'LocalStorage'],
    repoUrl: 'https://github.com/N30N41KS/webcfgpc',
    demoUrl: 'https://n30n41ks.github.io/webcfgpc/',
    demoLabel: 'Открыть сайт',
    previewUrl: 'https://n30n41ks.github.io/webcfgpc/',
  },
  sitevolbor: {
    category: 'Web · SPA',
    title: 'Зал славы вольной борьбы (sitevolbor)',
    summary:
      'Адаптивный информационный веб-сайт об истории развития и героях вольной борьбы с интерактивными модальными окнами.',
    highlights: [
      'Семантическая структура HTML5 и пользовательская стилизация на CSS3',
      'Интерактивные модальные окна на JavaScript для подробной информации',
      'Адаптивная вёрстка под десктопные и мобильные экраны',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
    repoUrl: 'https://github.com/N30N41KS/sitevolbor',
    demoUrl: 'https://n30n41ks.github.io/sitevolbor/',
    demoLabel: 'Открыть сайт',
    previewUrl: 'https://n30n41ks.github.io/sitevolbor/',
  },
  'op-bd': {
    category: 'Databases · PostgreSQL',
    title: 'Базы данных PostgreSQL (OP_BD)',
    summary:
      'Практические работы по проектированию реляционных баз данных на PostgreSQL и PL/pgSQL: схемы, запросы и резервные копии.',
    highlights: [
      'Проектирование связанных таблиц: продавцы (sellers), товары (products), клиенты (customers) и заказы (orders)',
      'SQL-скрипты развёртывания и проверки (ПР1.sql, pr2.sql, pr3.sql)',
      'Резервный дамп базы данных (1.backup) и отчёты по практическим работам',
    ],
    tags: ['PostgreSQL', 'PL/pgSQL', 'SQL', 'Database Design'],
    repoUrl: 'https://github.com/N30N41KS/OP_BD',
  },
};

document.addEventListener('DOMContentLoaded', () => {
  initIcons();
  initYear();
  initThemeToggle();
  initStarfield();
  initProjectFilters();
  initProjectModal();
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

function getStarMode() {
  try {
    return localStorage.getItem(STAR_MODE_KEY) === 'stars' ? 'stars' : 'constellations';
  } catch (e) {
    return 'constellations';
  }
}

function initStarfield() {
  const canvas = document.getElementById('space-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let starMode = getStarMode();
  const modeToggleBtn = document.getElementById('star-mode-toggle');
  const modeLabel = document.getElementById('star-mode-label');

  const syncModeUI = () => {
    if (modeToggleBtn) {
      modeToggleBtn.setAttribute('aria-pressed', starMode === 'constellations' ? 'true' : 'false');
    }
    if (modeLabel) {
      modeLabel.textContent = starMode === 'constellations' ? 'Созвездия' : 'Звёзды';
    }
  };
  syncModeUI();

  if (modeToggleBtn) {
    modeToggleBtn.addEventListener('click', () => {
      starMode = starMode === 'constellations' ? 'stars' : 'constellations';
      try {
        localStorage.setItem(STAR_MODE_KEY, starMode);
      } catch (e) {}
      syncModeUI();
    });
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const starCount = window.innerWidth < 640 ? 95 : 140;
  const stars = Array.from({ length: starCount }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 2.2 + 0.8,
    vx: Math.random() * 0.3 - 0.15,
    vy: Math.random() * 0.85 + 0.25,
    pushX: 0,
    pushY: 0,
    boost: 0,
    a: Math.random() * 0.8 + 0.2,
    accent: Math.random() > 0.82,
  }));

  const pointer = { x: -9999, y: -9999 };
  const ripples = [];

  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  });

  window.addEventListener('pointerleave', () => {
    pointer.x = -9999;
    pointer.y = -9999;
  });

  window.addEventListener('pointerdown', (e) => {
    if (prefersReducedMotion) return;
    if (e.target && e.target.closest('button, a, input, textarea, [role="dialog"]')) {
      return;
    }
    const rx = e.clientX;
    const ry = e.clientY;
    ripples.push({ x: rx, y: ry, radius: 8, maxRadius: 230, alpha: 0.55 });

    for (const st of stars) {
      const dx = st.x - rx;
      const dy = st.y - ry;
      const dist = Math.hypot(dx, dy);
      if (dist > 0 && dist < 190) {
        const force = (1 - dist / 190) * 5.2;
        st.pushX += (dx / dist) * force;
        st.pushY += (dy / dist) * force;
        st.boost = Math.min(1, st.boost + (1 - dist / 190) * 0.9);
      }
    }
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
  const linkDist = 110;

  const draw = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dark = isDarkMode();
    const starColor = dark ? '#ffffff' : '#64748b';
    const lineRgb = dark ? '168, 85, 247' : '124, 58, 237';

    ctx.clearRect(0, 0, w, h);

    if (starMode === 'constellations') {
      ctx.lineWidth = 0.7;
      for (let i = 0; i < stars.length; i++) {
        const a = stars[i];
        for (let j = i + 1; j < stars.length; j++) {
          const b = stars[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * (dark ? 0.16 : 0.12);
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (pointer.x > 0) {
          const mdist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (mdist < 150) {
            const alpha = (1 - mdist / 150) * (dark ? 0.38 : 0.25);
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${lineRgb}, ${rp.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      rp.radius += 6.5;
      rp.alpha *= 0.94;
      if (rp.radius >= rp.maxRadius || rp.alpha < 0.02) {
        ripples.splice(i, 1);
      }
    }

    for (const st of stars) {
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r + st.boost * 1.1, 0, Math.PI * 2);
      ctx.fillStyle = st.accent || st.boost > 0.25 ? '#a855f7' : starColor;
      ctx.globalAlpha = Math.min(1, st.a + st.boost * 0.5);
      ctx.fill();

      if (!prefersReducedMotion) {
        st.y -= st.vy - st.pushY;
        st.x += st.vx + st.pushX;
        st.pushX *= 0.92;
        st.pushY *= 0.92;
        st.boost *= 0.94;

        if (st.y < 0) {
          st.y = h;
          st.x = Math.random() * w;
        } else if (st.y > h) {
          st.y = 0;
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

function initProjectFilters() {
  const buttons = document.querySelectorAll('.project-filter-btn');
  const cards = document.querySelectorAll('.project-card');
  const counter = document.getElementById('projects-visible-count');
  if (!buttons.length || !cards.length) return;

  const activeClasses = ['active', 'bg-purple-600', 'text-white', 'border-purple-600'];
  const inactiveClasses = [
    'bg-white',
    'border-gray-200',
    'text-gray-700',
    'dark:bg-[#111111]',
    'dark:border-gray-800',
    'dark:text-gray-300',
  ];

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';
      buttons.forEach((b) => {
        const isActive = b === btn;
        activeClasses.forEach((cls) => b.classList.toggle(cls, isActive));
        inactiveClasses.forEach((cls) => b.classList.toggle(cls, !isActive));
      });

      let visibleCount = 0;
      cards.forEach((card) => {
        const cat = card.dataset.category || '';
        const show = filter === 'all' || cat === filter;
        card.classList.toggle('hidden', !show);
        if (show) visibleCount++;
      });

      if (counter) {
        counter.textContent = String(visibleCount);
      }
    });
  });
}

function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('project-modal-close');
  const categoryEl = document.getElementById('project-modal-category');
  const titleEl = document.getElementById('project-modal-title');
  const summaryEl = document.getElementById('project-modal-summary');
  const highlightsEl = document.getElementById('project-modal-highlights');
  const tagsEl = document.getElementById('project-modal-tags');
  const repoLink = document.getElementById('project-modal-repo-link');
  const demoLink = document.getElementById('project-modal-demo-link');
  const demoLabel = document.getElementById('project-modal-demo-label');
  const previewBtn = document.getElementById('project-modal-preview-toggle');
  const previewLabel = document.getElementById('project-modal-preview-label');
  const previewWrap = document.getElementById('project-modal-preview-wrap');
  const previewUrlEl = document.getElementById('project-modal-preview-url');
  const iframe = document.getElementById('project-modal-iframe');

  if (!modal || !closeBtn || !titleEl || !summaryEl || !highlightsEl || !tagsEl || !repoLink) {
    return;
  }

  let currentPreviewUrl = '';

  const hidePreview = () => {
    if (previewWrap) previewWrap.classList.add('hidden');
    if (iframe) iframe.removeAttribute('src');
    if (previewLabel) previewLabel.textContent = 'Живое превью';
  };

  const closeModal = () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    hidePreview();
  };

  const openModal = (projectId) => {
    const data = PROJECTS_DATA[projectId];
    if (!data) return;

    if (categoryEl) categoryEl.textContent = data.category;
    titleEl.textContent = data.title;
    summaryEl.textContent = data.summary;

    highlightsEl.textContent = '';
    for (const point of data.highlights) {
      const li = document.createElement('li');
      li.textContent = point;
      highlightsEl.appendChild(li);
    }

    tagsEl.textContent = '';
    for (const tag of data.tags) {
      const span = document.createElement('span');
      span.className = 'text-xs px-2.5 py-1 rounded-md bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300';
      span.textContent = tag;
      tagsEl.appendChild(span);
    }

    repoLink.href = data.repoUrl;

    if (demoLink && demoLabel && data.demoUrl) {
      demoLink.href = data.demoUrl;
      demoLabel.textContent = data.demoLabel || 'Открыть демо';
      demoLink.classList.remove('hidden');
    } else if (demoLink) {
      demoLink.classList.add('hidden');
    }

    currentPreviewUrl = data.previewUrl || '';
    hidePreview();
    if (previewBtn) {
      previewBtn.classList.toggle('hidden', !currentPreviewUrl);
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    closeBtn.focus();
  };

  if (previewBtn && previewWrap && iframe) {
    previewBtn.addEventListener('click', () => {
      if (!currentPreviewUrl) return;
      const isHidden = previewWrap.classList.contains('hidden');
      if (isHidden) {
        if (previewUrlEl) previewUrlEl.textContent = currentPreviewUrl;
        iframe.src = currentPreviewUrl;
        previewWrap.classList.remove('hidden');
        if (previewLabel) previewLabel.textContent = 'Скрыть превью';
      } else {
        hidePreview();
      }
    });
  }

  document.querySelectorAll('.open-project-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openModal(btn.dataset.projectId || '');
    });
  });

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target && e.target.closest('a, button')) return;
      openModal(card.dataset.projectId || '');
    });
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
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
