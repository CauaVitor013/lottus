/* ==========================================================================
   LOTTUS MARKETING - LOTTUS IA
   Configuracao centralizada, tema claro/escuro, WhatsApp, FAQ e demonstracao
   Sem cookies de rastreamento nem coleta de dados na demonstracao.
   ========================================================================== */

'use strict';

/**
 * ============================================================================
 * 1. CONFIGURACAO CENTRALIZADA
 * Numero oficial de WhatsApp em um unico campo (formato internacional, so digitos).
 * ============================================================================
 */
const WHATSAPP_NUMBER = '5513982336521';

const SITE_CONFIG = {
  companyName: 'Lottus Marketing',
  productName: 'Lottus IA',
  location: 'Santos/SP',
  domain: 'lottusmarketing.com.br',
  domainUrl: 'https://lottusmarketing.com.br',
  instagramHandle: '@lottus_marketing',
  instagramUrl: 'https://instagram.com/lottus_marketing',

  contact: {
    whatsappNumber: WHATSAPP_NUMBER,
    whatsappBaseMessage:
      'Olá! Vi o site da Lottus IA e gostaria de conversar sobre a secretária virtual.',
    // Campos opcionais exibidos no rodape apenas quando preenchidos
    email: '',
    cnpj: '',
    address: ''
  },

  texts: {
    heroTitle: 'Seu próximo paciente pode estar esperando uma resposta agora.',
    heroSubtitle:
      'A Lottus IA responde o WhatsApp da sua clínica, tira dúvidas e marca consultas mesmo quando a recepção não pode atender.',
    resultsStatement:
      'Uma operação mais organizada, com mais oportunidades de atendimento e crescimento.',
    aboutText:
      'A Lottus Marketing une tecnologia, atendimento e marketing para ajudar clínicas a organizar processos e aproveitar novas oportunidades.',
    ownersHighlight:
      'Você fala diretamente com os donos, da apresentação à implantação.',
    finalCtaTitle:
      'Enquanto sua equipe cuida dos pacientes, a Lottus IA cuida das oportunidades.',
    finalCtaSubtitle:
      'Converse com nossa equipe e veja como a secretária virtual pode ajudar no atendimento da sua clínica.'
  },

  results: [
    {
      value: 23,
      prefix: '',
      suffix: '',
      format: 'integer',
      label: 'clínicas atendidas',
      description: 'Operações atendendo no WhatsApp com padrão e agilidade.'
    },
    {
      value: 68,
      prefix: '+',
      suffix: '%',
      format: 'integer',
      label: 'de conversas atendidas',
      description: 'Mais pacientes respondidos no almoço, à noite e nos finais de semana.'
    },
    {
      value: 23,
      prefix: '+',
      suffix: '%',
      format: 'integer',
      label: 'de conversões',
      description: 'Mais contatos interessados avançando até a avaliação.'
    },
    {
      value: 4300,
      prefix: 'R$ ',
      suffix: '',
      format: 'currency-br',
      label: 'em faturamento gerado por agentes de IA',
      description: 'Receita vinda de contatos conduzidos até o agendamento.'
    }
  ],

  partners: [
    {
      area: 'Tecnologia e implantação',
      name: 'Cauã',
      role: 'Fundador, tecnologia e implantação.',
      photo: 'assets/socio-tecnologia.jpg',
      alt: 'Cauã, Fundador, tecnologia e implantação',
      responsibilities: [
        'Desenvolvimento de agentes de inteligência artificial.',
        'Integrações e automações.',
        'Sistemas e infraestrutura.',
        'Implementação e manutenção das soluções.'
      ]
    },
    {
      area: 'Comercial e criação',
      name: 'Gustavo',
      role: 'Fundador, comercial e criação.',
      photo: 'assets/socio-comercial.jpg',
      alt: 'Gustavo, Fundador, comercial e criação',
      responsibilities: [
        'Prospecção e relacionamento comercial.',
        'Estratégia de marketing.',
        'Produção de vídeos e criativos.',
        'Desenvolvimento de oportunidades comerciais.'
      ]
    }
  ]
};

/* ============================================================================
 * 2. UTILITARIOS
 * ============================================================================ */

function normalizeText(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClinicNameFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('clinica');
    if (!raw) return '';
    return raw.replace(/\s+/g, ' ').trim().slice(0, 60);
  } catch (e) {
    return '';
  }
}

function formatResultNumber(item) {
  const value =
    item.format === 'currency-br'
      ? Math.round(item.value).toLocaleString('pt-BR')
      : String(Math.round(item.value));
  return `${item.prefix || ''}${value}${item.suffix || ''}`;
}

function formatWhatsAppDisplay(rawNumber) {
  const digits = String(rawNumber || '').replace(/\D/g, '');
  if (!digits) return '';

  // Formato solicitado: +55 13 98233-6521
  if (digits.startsWith('55') && digits.length === 13) {
    return `+55 ${digits.slice(2, 4)} ${digits.slice(4, 9)}-${digits.slice(9)}`;
  }
  if (digits.startsWith('55') && digits.length === 12) {
    return `+55 ${digits.slice(2, 4)} ${digits.slice(4, 8)}-${digits.slice(8)}`;
  }
  return `+${digits}`;
}

function buildWhatsAppUrl(clinicName) {
  const digits = String(SITE_CONFIG.contact.whatsappNumber || '').replace(/\D/g, '');
  let message = SITE_CONFIG.contact.whatsappBaseMessage;
  if (clinicName) {
    message = `${message} Sou da ${clinicName}.`;
  }
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

/* ============================================================================
 * 3. HIDRATACAO DE CONFIGURACOES, WHATSAPP E CARDS DOS SOCIOS
 * ============================================================================ */

function hydrateSiteConfig() {
  const clinicFromUrl = getClinicNameFromUrl();
  const displayClinicName = clinicFromUrl || 'Sua Clínica';

  const textMap = {
    companyName: SITE_CONFIG.companyName,
    productName: SITE_CONFIG.productName,
    location: SITE_CONFIG.location,
    domain: SITE_CONFIG.domain,
    instagramHandle: SITE_CONFIG.instagramHandle,
    heroTitle: SITE_CONFIG.texts.heroTitle,
    heroSubtitle: SITE_CONFIG.texts.heroSubtitle,
    resultsStatement: SITE_CONFIG.texts.resultsStatement,
    aboutText: SITE_CONFIG.texts.aboutText,
    ownersHighlight: SITE_CONFIG.texts.ownersHighlight,
    finalCtaTitle: SITE_CONFIG.texts.finalCtaTitle,
    finalCtaSubtitle: SITE_CONFIG.texts.finalCtaSubtitle
  };

  document.querySelectorAll('[data-config]').forEach((el) => {
    const key = el.getAttribute('data-config');
    if (key && Object.prototype.hasOwnProperty.call(textMap, key)) {
      el.textContent = textMap[key];
    }
  });

  document.querySelectorAll('[data-config-href]').forEach((el) => {
    const key = el.getAttribute('data-config-href');
    if (key && SITE_CONFIG[key]) {
      el.setAttribute('href', SITE_CONFIG[key]);
    }
  });

  // Aplica ?clinica=NOME no celular do Hero e no cabecalho da demonstracao
  document.querySelectorAll('[data-clinic-name]').forEach((el) => {
    el.textContent = displayClinicName;
  });

  // Aplica o link unico configurado em TODOS os botoes e links de WhatsApp
  const waUrl = buildWhatsAppUrl(clinicFromUrl);
  document.querySelectorAll('[data-wa-cta]').forEach((el) => {
    el.setAttribute('href', waUrl);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  // Exibe o numero formatado (+55 13 98233-6521) onde configurado
  const formattedWa = formatWhatsAppDisplay(SITE_CONFIG.contact.whatsappNumber);
  document.querySelectorAll('[data-wa-display]').forEach((el) => {
    el.textContent = formattedWa;
  });

  // Campos opcionais do rodape
  if (SITE_CONFIG.contact.email) {
    const emailRow = document.getElementById('footer-email-row');
    const emailLink = document.getElementById('footer-email-link');
    const emailText = document.getElementById('footer-email-text');
    if (emailRow && emailLink && emailText) {
      emailLink.setAttribute('href', `mailto:${SITE_CONFIG.contact.email}`);
      emailText.textContent = SITE_CONFIG.contact.email;
      emailRow.hidden = false;
    }
  }

  const legalParts = [];
  if (SITE_CONFIG.contact.cnpj) legalParts.push(`CNPJ: ${SITE_CONFIG.contact.cnpj}`);
  if (SITE_CONFIG.contact.address) legalParts.push(SITE_CONFIG.contact.address);
  if (legalParts.length > 0) {
    const extraEl = document.getElementById('footer-legal-extra');
    if (extraEl) {
      extraEl.textContent = ` • ${legalParts.join(' • ')}`;
      extraEl.hidden = false;
    }
  }

  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Indicadores de resultados
  const resultCards = document.querySelectorAll('#results-grid .result-card');
  SITE_CONFIG.results.forEach((item, idx) => {
    const card = resultCards[idx];
    if (!card) return;
    const valEl = card.querySelector('.result-value');
    const labelEl = card.querySelector('.result-label');
    const descEl = card.querySelector('.result-desc');
    if (valEl) valEl.textContent = formatResultNumber(item);
    if (labelEl) labelEl.textContent = item.label;
    if (descEl) descEl.textContent = item.description;
  });

  // Cards dos socios com as fotos reais restauradas
  SITE_CONFIG.partners.forEach((partner, idx) => {
    const card = document.querySelector(`.partner-card[data-partner-index="${idx}"]`);
    if (!card) return;
    const img = card.querySelector('.partner-photo');
    const areaEl = card.querySelector('[data-partner-field="area"]');
    const nameEl = card.querySelector('[data-partner-field="name"]');
    const roleEl = card.querySelector('[data-partner-field="role"]');
    const listEl = card.querySelector('[data-partner-field="responsibilities"]');

    if (img) {
      img.setAttribute('src', partner.photo);
      img.setAttribute('alt', partner.alt);
    }
    if (areaEl) areaEl.textContent = partner.area;
    if (nameEl) nameEl.textContent = partner.name;
    if (roleEl) roleEl.textContent = partner.role;
    if (listEl && Array.isArray(partner.responsibilities)) {
      listEl.innerHTML = partner.responsibilities
        .map((r) => `<li>${escapeHtml(r)}</li>`)
        .join('');
    }
  });
}

/* ============================================================================
 * 4. ALTERNANCIA DE TEMA CLARO / ESCURO
 * Segue prefers-color-scheme por padrao e guarda escolha manual no localStorage
 * ============================================================================ */

function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  const metaTheme = document.getElementById('meta-theme-color');
  const root = document.documentElement;

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem('lottus-theme');
      return saved === 'light' || saved === 'dark' ? saved : null;
    } catch (e) {
      return null;
    }
  }

  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#13151B' : '#FAFAFA');
    }
    if (toggleBtn) {
      const isDark = theme === 'dark';
      const label = isDark ? 'Ativar modo claro' : 'Ativar modo escuro';
      toggleBtn.setAttribute('aria-label', label);
      toggleBtn.setAttribute('aria-pressed', String(isDark));
    }
    if (persist) {
      try {
        localStorage.setItem('lottus-theme', theme);
      } catch (e) {
        // Ignora caso o navegador bloqueie o armazenamento local
      }
    }
  }

  const initial =
    root.getAttribute('data-theme') === 'dark'
      ? 'dark'
      : root.getAttribute('data-theme') === 'light'
      ? 'light'
      : window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';

  applyTheme(initial, false);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }

  // Atualiza automaticamente com o sistema se o visitante ainda nao escolheu manualmente
  if (window.matchMedia) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = (event) => {
      if (!getSavedTheme()) {
        applyTheme(event.matches ? 'dark' : 'light', false);
      }
    };
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', onSystemChange);
    } else if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(onSystemChange);
    }
  }
}

/* ============================================================================
 * 5. NAVEGACAO E MENU MOBILE
 * ============================================================================ */

function initNavigation() {
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const desktopLinks = document.querySelectorAll('.desktop-nav .nav-link');

  function setDrawerState(open) {
    if (!menuToggle || !drawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute(
      'aria-label',
      open ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
    );
    drawer.hidden = !open;
  }

  if (menuToggle && drawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerState(!isOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerState(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !drawer.hidden) {
        setDrawerState(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024 && !drawer.hidden) {
        setDrawerState(false);
      }
    });
  }

  // Destaque simples da secao ativa na navegacao desktop
  if ('IntersectionObserver' in window && desktopLinks.length > 0) {
    const sections = Array.from(desktopLinks)
      .map((link) => {
        const href = link.getAttribute('href');
        return href && href.startsWith('#') ? document.querySelector(href) : null;
      })
      .filter(Boolean);

    if (sections.length === 0) return;

    const navObserver = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 180) {
          desktopLinks.forEach((link) => link.classList.remove('is-active'));
          return;
        }
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          desktopLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }
}

/* ============================================================================
 * 6. FAQ (ACORDEAO SIMPLES E ACESSIVEL)
 * ============================================================================ */

function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  if (items.length === 0) return;

  items.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      items.forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.faq-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ============================================================================
 * 7. DEMONSTRACAO INTERATIVA (FORMATO APLICATIVO DE MENSAGENS)
 * Visitante = paciente | Clinica (Lottus IA) = respostas automaticas
 * Atraso de 0,8s a 1,5s com indicador "digitando..."
 * ============================================================================ */

function initInteractiveDemo() {
  const messagesEl = document.getElementById('demo-messages');
  const typingEl = document.getElementById('demo-typing');
  const quickRepliesEl = document.getElementById('demo-quick-replies');
  const formEl = document.getElementById('demo-form');
  const inputEl = document.getElementById('demo-input');
  const sendBtn = document.getElementById('demo-send-btn');
  const resetBtn = document.getElementById('demo-reset-btn');
  const contactStatusEl = document.getElementById('demo-contact-status');
  const scenarioTabs = document.querySelectorAll('.scenario-tab');

  if (!messagesEl || !formEl || !inputEl) return;

  const clinicName = getClinicNameFromUrl() || 'Sua Clínica';

  const DOUBLE_TICK_SVG =
    '<svg class="msg-ticks" viewBox="0 0 18 11" fill="none" aria-hidden="true">' +
    '<path d="M1.5 5.8 4.8 9.2 11.5 1.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M6.5 5.8 9.8 9.2 16.5 1.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</svg>';

  const state = {
    sessionToken: 0,
    isTyping: false,
    scenario: 'agendamento',
    step: 'agendamento_procedimento',
    nightMode: false,
    nightMinuteOffset: 0,
    patientName: '',
    context: {
      procedure: '',
      slot: '',
      plan: '',
      currentAppt: ''
    }
  };

  const KNOWN_PLANS = [
    'Amil Dental',
    'Bradesco Dental',
    'OdontoPrev',
    'SulAmérica Odonto',
    'Porto Seguro Odonto',
    'Unimed Odonto',
    'MetLife'
  ];

  const APPOINTMENT_SLOTS = [
    'Amanhã às 10:30',
    'Amanhã às 15:00',
    'Quinta às 09:30',
    'Sexta às 14:00'
  ];

  const RESCHEDULE_SLOTS = [
    'Quinta às 11:00',
    'Sexta às 16:30',
    'Segunda às 09:00'
  ];

  const NIGHT_SLOTS = [
    'Amanhã às 11:00',
    'Quinta às 15:30',
    'Sexta às 10:00'
  ];

  function randomReplyDelay() {
    // Entre 800 ms e 1500 ms (0,8 a 1,5 s)
    return 800 + Math.floor(Math.random() * 701);
  }

  function getTimestamp() {
    if (state.nightMode) {
      const totalMinutes = 22 * 60 + 47 + state.nightMinuteOffset;
      const hour = Math.floor(totalMinutes / 60) % 24;
      const minute = totalMinutes % 60;
      state.nightMinuteOffset += 1;
      return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
    }
    const now = new Date();
    return now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }

  function scrollToBottom() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
    requestAnimationFrame(() => {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    });
  }

  function syncInputButtonState() {
    if (!sendBtn) return;
    const hasText = inputEl.value.trim().length > 0;
    sendBtn.classList.toggle('has-text', hasText);
    sendBtn.setAttribute('aria-label', hasText ? 'Enviar mensagem' : 'Digite uma mensagem para enviar');
  }

  function setActiveScenarioTab(key) {
    scenarioTabs.forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-scenario') === key);
    });
  }

  function appendDatePill(label) {
    const pill = document.createElement('div');
    pill.className = 'msg-date-pill';
    pill.textContent = label;
    messagesEl.appendChild(pill);
  }

  function appendMessage(sender, paragraphs) {
    const row = document.createElement('div');
    row.className = `msg-row ${sender === 'user' ? 'msg-row-out' : 'msg-row-in'}`;

    const bubble = document.createElement('div');
    bubble.className = `msg-bubble ${sender === 'user' ? 'msg-bubble-out' : 'msg-bubble-in'}`;

    const lines = Array.isArray(paragraphs) ? paragraphs : [paragraphs];
    lines.forEach((line) => {
      const p = document.createElement('p');
      p.innerHTML = line;
      bubble.appendChild(p);
    });

    const meta = document.createElement('span');
    meta.className = 'msg-meta';
    meta.innerHTML =
      sender === 'user'
        ? `<span>${getTimestamp()}</span>${DOUBLE_TICK_SVG}`
        : `<span>${getTimestamp()}</span>`;

    bubble.appendChild(meta);
    row.appendChild(bubble);
    messagesEl.appendChild(row);
    scrollToBottom();
  }

  function setQuickReplies(options) {
    quickRepliesEl.innerHTML = '';
    if (!Array.isArray(options) || options.length === 0) return;

    options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quick-reply-btn';
      btn.textContent = typeof opt === 'string' ? opt : opt.label;
      btn.addEventListener('click', () => {
        if (state.isTyping) return;
        if (typeof opt === 'object' && opt.scenario) {
          startScenario(opt.scenario, true);
          return;
        }
        const value = typeof opt === 'string' ? opt : opt.value || opt.label;
        handleUserInput(value);
      });
      quickRepliesEl.appendChild(btn);
    });
  }

  function showBotReply(paragraphs, quickReplies, immediate = false) {
    const token = state.sessionToken;

    if (immediate) {
      appendMessage('bot', paragraphs);
      setQuickReplies(quickReplies || []);
      return;
    }

    state.isTyping = true;
    setQuickReplies([]);
    if (typingEl) typingEl.hidden = false;
    if (contactStatusEl) contactStatusEl.textContent = 'digitando...';
    scrollToBottom();

    window.setTimeout(() => {
      if (token !== state.sessionToken) return;
      state.isTyping = false;
      if (typingEl) typingEl.hidden = true;
      if (contactStatusEl) contactStatusEl.textContent = 'online';
      appendMessage('bot', paragraphs);
      setQuickReplies(quickReplies || []);
    }, randomReplyDelay());
  }

  function getPostScenarioOptions(current) {
    const all = [
      { label: 'Marcar consulta', scenario: 'agendamento' },
      { label: 'Convênio', scenario: 'convenio' },
      { label: 'Remarcar', scenario: 'reagendamento' },
      { label: 'Falar com uma pessoa', scenario: 'humano' },
      { label: 'Fora do horário', scenario: 'fora-expediente' }
    ].filter((item) => item.scenario !== current);
    return all.slice(0, 3);
  }

  function startScenario(scenarioKey, animated = true) {
    state.sessionToken += 1;
    state.isTyping = false;
    state.scenario = scenarioKey;
    state.nightMode = scenarioKey === 'fora-expediente';
    state.nightMinuteOffset = 0;
    state.patientName = '';
    state.context = { procedure: '', slot: '', plan: '', currentAppt: '' };

    messagesEl.innerHTML = '';
    if (typingEl) typingEl.hidden = true;
    if (contactStatusEl) contactStatusEl.textContent = 'online';
    setQuickReplies([]);
    setActiveScenarioTab(scenarioKey);

    if (scenarioKey === 'agendamento') {
      state.step = 'agendamento_procedimento';
      appendDatePill('Hoje');
      appendMessage('user', 'Olá! Gostaria de marcar uma avaliação.');
      showBotReply(
        [
          `Olá! Aqui é da <strong>${escapeHtml(clinicName)}</strong>.`,
          'Qual procedimento ou avaliação você gostaria de marcar?'
        ],
        ['Avaliação geral', 'Limpeza', 'Clareamento', 'Implante', 'Ortodontia'],
        !animated
      );
      return;
    }

    if (scenarioKey === 'convenio') {
      state.step = 'convenio_qual';
      appendDatePill('Hoje');
      appendMessage('user', 'Oi, vocês atendem por convênio odontológico?');
      showBotReply(
        [
          'Olá! Atendemos alguns convênios conforme o procedimento.',
          'Qual é o nome do seu plano para eu verificar?'
        ],
        ['Amil Dental', 'Bradesco Dental', 'OdontoPrev', 'SulAmérica Odonto', 'Outro convênio'],
        !animated
      );
      return;
    }

    if (scenarioKey === 'reagendamento') {
      state.step = 'reagendamento_identificar';
      appendDatePill('Hoje');
      appendMessage('user', 'Oi, preciso remarcar minha consulta.');
      showBotReply(
        [
          'Sem problemas! Posso ver outro horário para você.',
          'Pode me informar seu nome para localizar o agendamento?'
        ],
        ['Carlos Mendes (Quarta, 10:00)', 'Fernanda Costa (Quinta, 14:30)'],
        !animated
      );
      return;
    }

    if (scenarioKey === 'humano') {
      state.step = 'humano_motivo';
      appendDatePill('Hoje');
      appendMessage('user', 'Quero falar com uma pessoa da recepção.');
      showBotReply(
        [
          `Claro! Vou passar sua conversa para a equipe da <strong>${escapeHtml(clinicName)}</strong>.`,
          'Quer me adiantar o assunto ou prefere falar direto com a recepção?'
        ],
        ['Dúvida sobre orçamento', 'Assunto financeiro', 'Passar agora'],
        !animated
      );
      return;
    }

    if (scenarioKey === 'fora-expediente') {
      state.step = 'noite_horario';
      state.context.procedure = 'Avaliação para clareamento';
      appendDatePill('Hoje, 22:47 - Fora do horário');
      appendMessage(
        'user',
        'Boa noite! Sei que já fechou, mas queria ver um horário para clareamento.'
      );
      showBotReply(
        [
          'Boa noite! Nossa recepção presencial já encerrou hoje, mas consigo adiantar seu agendamento agora mesmo.',
          'Tenho estes horários disponíveis para avaliação:'
        ],
        [...NIGHT_SLOTS, 'Qual o horário da clínica?'],
        !animated
      );
    }
  }

  function detectInsurancePlan(rawText) {
    const norm = normalizeText(rawText);
    return (
      KNOWN_PLANS.find((plan) => norm.includes(normalizeText(plan).split(' ')[0])) || null
    );
  }

  function detectSlotFromText(rawText, list) {
    const norm = normalizeText(rawText);
    const exact = list.find((s) => normalizeText(s) === norm);
    if (exact) return exact;
    if (norm.includes('amanha') || norm.includes('10:30') || norm.includes('11:00') || norm.includes('manha')) return list[0];
    if (norm.includes('15:00') || norm.includes('15:30') || norm.includes('tarde')) return list[1] || list[0];
    if (norm.includes('quinta')) return list.find((s) => normalizeText(s).includes('quinta')) || list[1] || list[0];
    if (norm.includes('sexta')) return list.find((s) => normalizeText(s).includes('sexta')) || list[list.length - 1];
    if (norm.includes('segunda')) return list.find((s) => normalizeText(s).includes('segunda')) || list[list.length - 1];
    if (/\d{1,2}\s*(h|:|horas?)/.test(norm) || /(terca|quarta|sabado|hoje|horario)/.test(norm)) {
      return rawText.trim();
    }
    return null;
  }

  function looksLikeDentalProcedure(rawText) {
    const norm = normalizeText(rawText);
    if (rawText.includes('?')) return false;
    return /(avaliacao|limpeza|profilaxia|clareamento|implante|protese|ortodontia|aparelho|canal|lente|faceta|extracao|siso|restauracao|carie|gengiva|periodontia|consulta|checkup|manutencao|dor)/.test(
      norm
    );
  }

  function extractLikelyName(rawText) {
    const cleaned = rawText
      .replace(/^(meu nome e|meu nome é|me chamo|sou o|sou a|sou|aqui e|aqui é)\s+/i, '')
      .replace(/\s*\(.*?\)\s*/g, '')
      .trim();
    if (cleaned.length < 2) return null;
    return cleaned
      .split(/\s+/)
      .slice(0, 4)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  }

  function handleUserInput(rawText) {
    const text = String(rawText || '').trim();
    if (!text || state.isTyping) return;

    appendMessage('user', escapeHtml(text));
    const norm = normalizeText(text);

    // Limite de seguranca clinica (nao diagnostica nem receita)
    if (
      /(remedio|medicamento|antibiotico|ibuprofeno|dipirona|amoxicilina|diagnostico|prescrever|tomar para dor)/.test(
        norm
      )
    ) {
      showBotReply(
        [
          'Não indico medicamentos nem faço diagnóstico, pois apenas o dentista pode avaliar o seu caso com segurança.',
          'Posso passar sua mensagem para a equipe ou ver um horário de avaliação. Como prefere?'
        ],
        [
          { label: 'Falar com uma pessoa', scenario: 'humano' },
          { label: 'Marcar consulta', scenario: 'agendamento' }
        ]
      );
      return;
    }

    // Pedido direto de atendimento humano em qualquer etapa
    if (
      state.step !== 'humano_motivo' &&
      /(falar com (uma )?pessoa|atendente|humano|recepcionista|alguem da clinica)/.test(norm)
    ) {
      state.scenario = 'humano';
      state.step = 'humano_motivo';
      setActiveScenarioTab('humano');
      showBotReply(
        [
          `Sem problemas! Vou encaminhar você para a equipe da <strong>${escapeHtml(clinicName)}</strong>.`,
          'Quer informar o assunto para agilizar?'
        ],
        ['Dúvida sobre orçamento', 'Assunto financeiro', 'Passar agora']
      );
      return;
    }

    // CENARIO 1: MARCAR CONSULTA
    if (state.step === 'agendamento_procedimento' && looksLikeDentalProcedure(text)) {
      state.context.procedure = text;
      state.step = 'agendamento_horario';
      showBotReply(
        [
          `Certo! Consultei a agenda para <strong>${escapeHtml(text)}</strong>.`,
          'Tenho estes horários disponíveis. Qual fica melhor para você?'
        ],
        APPOINTMENT_SLOTS
      );
      return;
    }

    if (state.step === 'agendamento_horario') {
      const slot = detectSlotFromText(text, APPOINTMENT_SLOTS);
      if (slot) {
        state.context.slot = slot;
        state.step = 'agendamento_nome';
        showBotReply(
          [
            `Horário separado: <strong>${escapeHtml(slot)}</strong>.`,
            'Qual é o seu nome completo para confirmar o agendamento?'
          ],
          ['Mariana Silva', 'Rafael Almeida']
        );
        return;
      }
    }

    if (state.step === 'agendamento_nome' && !text.includes('?')) {
      const name = extractLikelyName(text) || 'Mariana Silva';
      state.patientName = name;
      state.step = 'finalizado';
      showBotReply(
        [
          `Pronto, <strong>${escapeHtml(name)}</strong>! Sua consulta está confirmada:`,
          `• Procedimento: ${escapeHtml(state.context.procedure || 'Avaliação')}<br>• Horário: ${escapeHtml(state.context.slot || 'Amanhã às 10:30')}<br>• Local: ${escapeHtml(clinicName)}`
        ],
        getPostScenarioOptions('agendamento')
      );
      return;
    }

    // CENARIO 2: CONVENIO
    if (state.step === 'convenio_qual' && !text.includes('?')) {
      if (norm === 'outro convenio') {
        showBotReply(['Pode escrever o nome do seu convênio aqui que eu registro para a equipe verificar.'], []);
        return;
      }
      const plan = detectInsurancePlan(text) || text;
      state.context.plan = plan;
      state.step = 'convenio_followup';
      showBotReply(
        [
          `Anotei o convênio <strong>${escapeHtml(plan)}</strong>.`,
          'Como a cobertura muda conforme o plano e o procedimento, nossa equipe confirma as condições exatas para você.',
          'Prefere enviar para confirmação da equipe ou agendar uma avaliação particular?'
        ],
        ['Confirmar com a equipe', 'Marcar avaliação particular', 'Falar com uma pessoa']
      );
      return;
    }

    if (state.step === 'convenio_followup') {
      if (/(particular|marcar|avaliacao)/.test(norm)) {
        state.scenario = 'agendamento';
        state.step = 'agendamento_procedimento';
        setActiveScenarioTab('agendamento');
        showBotReply(
          ['Combinado! Qual procedimento você gostaria de avaliar?'],
          ['Avaliação geral', 'Limpeza', 'Clareamento', 'Implante']
        );
        return;
      }
      if (/(confirmar|equipe|sim|pode|enviar|validar)/.test(norm)) {
        state.step = 'finalizado';
        showBotReply(
          [
            `Encaminhei a consulta sobre <strong>${escapeHtml(state.context.plan)}</strong> para a equipe da <strong>${escapeHtml(clinicName)}</strong>.`,
            'Assim que verificarem a cobertura, eles respondem nesta mesma conversa.'
          ],
          getPostScenarioOptions('convenio')
        );
        return;
      }
    }

    // CENARIO 3: REMARCAR
    if (state.step === 'reagendamento_identificar' && !text.includes('?')) {
      const name = extractLikelyName(text) || 'Carlos Mendes';
      state.patientName = name;
      const oldSlot = text.includes('(') ? text.match(/\((.*?)\)/)[1] : 'Quarta, 10:00';
      state.context.currentAppt = oldSlot;
      state.step = 'reagendamento_horario';
      showBotReply(
        [
          `Encontrei seu horário, <strong>${escapeHtml(name)}</strong> (${escapeHtml(oldSlot)}).`,
          'Para qual destes novos horários prefere alterar?'
        ],
        RESCHEDULE_SLOTS
      );
      return;
    }

    if (state.step === 'reagendamento_horario') {
      const newSlot = detectSlotFromText(text, RESCHEDULE_SLOTS);
      if (newSlot) {
        state.context.slot = newSlot;
        state.step = 'finalizado';
        showBotReply(
          [
            `Tudo certo, <strong>${escapeHtml(state.patientName || 'paciente')}</strong>! Sua consulta foi remarcada para <strong>${escapeHtml(newSlot)}</strong> e o horário anterior foi liberado.`
          ],
          getPostScenarioOptions('reagendamento')
        );
        return;
      }
    }

    // CENARIO 4: FALAR COM UMA PESSOA
    if (state.step === 'humano_motivo') {
      const topic = norm.includes('passar agora') ? 'Atendimento direto' : text;
      state.step = 'finalizado';
      showBotReply(
        [
          `Pronto! Encaminhei sua conversa para a recepção da <strong>${escapeHtml(clinicName)}</strong> (assunto: ${escapeHtml(topic)}).`,
          'A equipe recebe o histórico completo para continuar daqui.'
        ],
        getPostScenarioOptions('humano')
      );
      return;
    }

    // CENARIO 5: FORA DO HORARIO
    if (state.step === 'noite_horario') {
      if (/(horario da clinica|abre|funcionamento)/.test(norm)) {
        showBotReply(
          [
            'Atendemos presencialmente de segunda a sexta, das 08:30 às 19:00, e sábado das 08:30 às 13:00.',
            'Se quiser, já deixo sua avaliação marcada em um destes horários:'
          ],
          NIGHT_SLOTS
        );
        return;
      }
      const slot = detectSlotFromText(text, NIGHT_SLOTS);
      if (slot) {
        state.context.slot = slot;
        state.step = 'noite_nome';
        showBotReply(
          [
            `Separei <strong>${escapeHtml(slot)}</strong> para sua avaliação.`,
            'Qual é o seu nome completo para deixar tudo pronto para amanhã cedo?'
          ],
          ['Lucas Oliveira', 'Beatriz Rocha']
        );
        return;
      }
    }

    if (state.step === 'noite_nome' && !text.includes('?')) {
      const name = extractLikelyName(text) || 'Lucas Oliveira';
      state.patientName = name;
      state.step = 'finalizado';
      showBotReply(
        [
          `Pronto, <strong>${escapeHtml(name)}</strong>! Sua avaliação está marcada para <strong>${escapeHtml(state.context.slot || 'Amanhã às 11:00')}</strong>.`,
          'Amanhã cedo nossa recepção já abre o dia com seu horário confirmado. Boa noite!'
        ],
        getPostScenarioOptions('fora-expediente')
      );
      return;
    }

    // RECONHECIMENTO LIVRE (QUANDO O TEXTO FOGE DO ROTEIRO ATUAL)
    const directPlan = detectInsurancePlan(text);
    if (directPlan || /(convenio|plano|amil|bradesco|odontoprev|sulamerica|unimed)/.test(norm)) {
      state.scenario = 'convenio';
      setActiveScenarioTab('convenio');
      if (directPlan) {
        state.context.plan = directPlan;
        state.step = 'convenio_followup';
        showBotReply(
          [
            `Anotei o convênio <strong>${escapeHtml(directPlan)}</strong>. Nossa equipe pode confirmar as condições exatas de cobertura para você.`,
            'Deseja encaminhar para a equipe ou marcar uma avaliação particular?'
          ],
          ['Confirmar com a equipe', 'Marcar avaliação particular']
        );
      } else {
        state.step = 'convenio_qual';
        showBotReply(
          ['Qual é o nome do seu convênio para eu verificar?'],
          ['Amil Dental', 'Bradesco Dental', 'OdontoPrev', 'SulAmérica Odonto']
        );
      }
      return;
    }

    if (/(remarcar|reagendar|cancelar|trocar horario|mudar consulta)/.test(norm)) {
      state.scenario = 'reagendamento';
      state.step = 'reagendamento_identificar';
      setActiveScenarioTab('reagendamento');
      showBotReply(
        ['Posso ajudar a alterar sua consulta. Qual é o seu nome completo?'],
        ['Carlos Mendes (Quarta, 10:00)', 'Fernanda Costa (Quinta, 14:30)']
      );
      return;
    }

    if (/(marcar|agendar|avaliacao|consulta|limpeza|clareamento|implante|ortodontia|aparelho)/.test(norm)) {
      state.scenario = 'agendamento';
      state.step = 'agendamento_procedimento';
      setActiveScenarioTab('agendamento');
      showBotReply(
        ['Claro! Qual procedimento ou avaliação você gostaria de marcar?'],
        ['Avaliação geral', 'Limpeza', 'Clareamento', 'Implante']
      );
      return;
    }

    if (/(preco|valor|quanto custa|orcamento)/.test(norm)) {
      showBotReply(
        [
          'Os valores variam conforme a avaliação presencial do dentista.',
          'Se quiser, posso verificar um horário de avaliação ou passar para nossa equipe.'
        ],
        [
          { label: 'Marcar consulta', scenario: 'agendamento' },
          { label: 'Falar com uma pessoa', scenario: 'humano' }
        ]
      );
      return;
    }

    if (/(obrigado|obrigada|valeu|tchau|ate mais)/.test(norm)) {
      showBotReply(
        ['Por nada! Se precisar de mais alguma coisa, estou por aqui.'],
        [
          { label: 'Marcar consulta', scenario: 'agendamento' },
          { label: 'Convênio', scenario: 'convenio' },
          { label: 'Remarcar', scenario: 'reagendamento' }
        ]
      );
      return;
    }

    // Resposta cordial quando o texto foge do roteiro
    showBotReply(
      [
        'Obrigado pela mensagem! Por aqui consigo ajudar com agendamento, convênios, remarcação ou encaminhar você para nossa equipe.',
        'Qual dessas opções você precisa agora?'
      ],
      [
        { label: 'Marcar consulta', scenario: 'agendamento' },
        { label: 'Convênio', scenario: 'convenio' },
        { label: 'Remarcar', scenario: 'reagendamento' },
        { label: 'Falar com uma pessoa', scenario: 'humano' }
      ]
    );
  }

  scenarioTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-scenario');
      if (key) startScenario(key, true);
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      startScenario(state.scenario || 'agendamento', true);
    });
  }

  inputEl.addEventListener('input', syncInputButtonState);

  formEl.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = inputEl.value.trim();
    if (!value || state.isTyping) return;
    inputEl.value = '';
    syncInputButtonState();
    handleUserInput(value);
  });

  syncInputButtonState();
  startScenario('agendamento', false);
}

/* ============================================================================
 * 8. INICIALIZACAO
 * ============================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  hydrateSiteConfig();
  initThemeToggle();
  initNavigation();
  initFaqAccordion();
  initInteractiveDemo();
});
