/* =========================================================
   PEDRO VICTOR BAHIA — PORTFÓLIO INTERATIVO
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndScroll();
  initScrollProgress();
  initMobileMenu();
  initCursorSpotlight();
  initCardSpotlight();
  initTypingEffect();
  initCodeTabs();
  initScrollReveal();
  initScrollSpy();
  initProjectFilters();
  initProjectModal();
  initCopyEmail();
  initContactForm();
  initCurrentYear();
});

/* ---------------------------------------------------------
   DADOS DOS PROJETOS (edite aqui para atualizar o modal!)
   --------------------------------------------------------- */
const PROJECTS_DATA = {
  'zynk-music': {
    category: 'Destaque • App Multiplataforma (Flutter)',
    badgeClass: 'badge--cyan',
    title: 'Zynk Music',
    subtitle: 'Player de música nativo para Windows (.exe) e Android (.apk) com Zynk Jam, letras 50fps e Discord RPC',
    image: 'assets/project-zynk-music.png',
    imageAlt: 'Site oficial e preview do Zynk Music com player, letras sincronizadas e sala Zynk Jam',
    description:
      'Player de música nativo multiplataforma desenvolvido em Flutter (Dart, Riverpod, GoRouter, SQLite e media_kit) com backend próprio em Node.js hospedado no Render. Combina a organização de biblioteca e visual do Spotify com descoberta instantânea, sincronização em tempo real com amigos e instaladores oficiais para Windows x64 e Android.',
    highlights: [
      'Busca ao vivo, perfis completos de artistas com cor ambiente dinâmica, importação de playlists do YouTube e suporte a áudio local (MP3, FLAC, M4A, WAV, OGG e AAC)',
      'Letras sincronizadas estilo karaoke (50fps) com auto-scroll suave e clique em qualquer verso para pular na música',
      'Zynk Jam (salas ZYNK-XXXX sincronizadas em tempo real com fila colaborativa) + Discord Rich Presence automático no Windows com capa e barra de tempo ao vivo',
      '10 temas profissionais, Recap estilo Stories, login Google OAuth 2.0 com Cloud Sync e atualizador automático com Patch Notes integrado'
    ],
    tags: ['Flutter', 'Dart', 'Riverpod', 'GoRouter', 'SQLite', 'Node.js', 'Discord RPC', 'Google OAuth', 'Windows & Android'],
    demoUrl: 'https://zynk-music.onrender.com',
    demoLabel: 'Site oficial ↗',
    repoUrl: 'https://github.com/zFearX/zynk-music'
  },
  'fear-ai-remote': {
    category: 'Destaque • IA & Software',
    badgeClass: 'badge--cyan',
    title: 'FearAI Remote',
    subtitle: 'Controle remoto seguro do PC via celular fora da rede Wi-Fi + Assistente de IA & Voz',
    image: 'assets/project-fearai-remote.png',
    imageAlt: 'Interface web/mobile real do FearAI Remote',
    description:
      'Plataforma autoral com aplicativo desktop Windows (PySide6) e cliente web/mobile que transmite a tela do computador em tempo real e permite controlar mouse, teclado e automações direto pelo celular — mesmo fora da mesma rede Wi-Fi — utilizando Tailscale Serve (HTTPS) e uma arquitetura própria de relay com QR Code de uso único e criptografia ponta a ponta (E2EE).',
    highlights: [
      'Dashboard desktop em PySide6 com métricas reais de CPU, RAM e rede, histórico em SQLite e botão de emergência ("PARAR TUDO")',
      'Transmissão de tela adaptativa via WebSocket autenticado + controle real no Windows via Win32 SendInput com revisão local',
      'Acesso externo fora da LAN sem abrir portas no roteador (Tailscale HTTPS + relay próprio com QR Code e E2EE)',
      'Assistente de voz pt-BR offline (Vosk + SAPI) e automações com IA mediante consentimento e permissões granulares'
    ],
    tags: ['Python', 'PySide6', 'FastAPI', 'WebSockets', 'JavaScript', 'SQLite', 'Tailscale', 'Vosk (IA)'],
    repoUrl: 'https://github.com/zFearX/fearai-remote'
  },
  seccheck: {
    category: 'Demo ao Vivo • Cyber Security',
    badgeClass: 'badge--emerald',
    title: 'SecCheck',
    subtitle: 'Workbench client-side de auditoria de segurança web (React + TypeScript + Web Crypto)',
    image: 'assets/project-seccheck.png',
    imageAlt: 'Interface real do SecCheck mostrando auditoria de senhas e k-Anonymity',
    description:
      'Aplicação web 100% client-side desenvolvida em React 19, TypeScript estrito e Tailwind CSS para auditoria prática de segurança defensiva sem enviar nenhum dado sensível para servidores externos. Inclui suíte de testes unitários em Vitest e deploy contínuo via GitHub Actions.',
    highlights: [
      'Auditor de senhas com entropia efetiva, detecção de leetspeak, verificação de vazamentos via API HIBP por k-Anonymity (só 5 chars do SHA-1) e gerador CSPRNG sem viés',
      'Inspetor JWT com decodificação UTF-8, detecção de alg="none", PII exposta, path traversal em kid e verificação criptográfica real HS256 via Web Crypto',
      'Analisador OWASP de cabeçalhos HTTP (nota A+ a F), detecção de fingerprinting (Server / X-Powered-By) e snippets de hardening para Nginx, Express e Caddy',
      'Calculadora de hashes SHA-256/384/512/SHA-1 para textos e arquivos locais com comparador de integridade em tempo constante + 11 testes unitários Vitest'
    ],
    tags: ['React 19', 'TypeScript', 'Tailwind CSS', 'Web Crypto API', 'Vitest', 'GitHub Actions'],
    demoUrl: 'https://zfearx.github.io/seccheck/',
    repoUrl: 'https://github.com/zFearX/seccheck'
  },
  'guia-yoga': {
    category: 'Cliente • Site no Ar (Código Privado)',
    badgeClass: 'badge--amber',
    title: 'Guia Yoga — Leandro Campos',
    subtitle: 'Plataforma web de estúdio, blog dinâmico e formação de professores de Yoga',
    image: 'assets/project-guia-yoga.png',
    imageAlt: 'Interface real do site Guia Yoga por Leandro Campos',
    description:
      'Projeto comercial desenvolvido sob medida para o professor Leandro Campos (Vilas do Atlântico, Lauro de Freitas - BA). Une site institucional com estética dark editorial minimalista, conversão direta para WhatsApp, blog dinâmico, área exclusiva do aluno autenticada no Supabase e automação de liberação via Edge Function (webhook Hotmart).',
    highlights: [
      'Design editorial escuro com tipografia Cormorant Garamond + Plus Jakarta Sans, SEO estruturado (JSON-LD) e responsividade mobile-first',
      'Área do Aluno autenticada com Supabase (PostgreSQL + RLS) para acesso a materiais e módulos da Formação em Yoga',
      'Integração automatizada via Supabase Edge Function para receber webhooks da Hotmart',
      'Blog de estudos gerenciado via banco de dados e conversão direta de aulas presenciais e online via WhatsApp'
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Supabase', 'Edge Functions', 'Hotmart Webhook', 'SEO'],
    demoUrl: 'https://guiayoga.com.br/',
    demoLabel: 'Visitar site ↗',
    repoUrl: null
  },
  'bella-gata': {
    category: 'TCC Aprovado • SENAI (Privado)',
    badgeClass: 'badge--indigo',
    title: 'Projeto Bella Gata',
    subtitle: 'E-commerce de maquiagem, agendamento de studio e acessibilidade WCAG 2.1',
    image: 'assets/project-bella-gata.png',
    imageAlt: 'Página inicial real do site Bella Gata Beleza e Estética',
    description:
      'Plataforma web full-stack aprovada como Trabalho de Conclusão de Curso (TCC) de Análise e Desenvolvimento de Sistemas no SENAI. Une e-commerce de beleza, consultor virtual e agendamento de serviços no studio com Vue 3 + Vite no front-end e Node.js + Express + MySQL no back-end.',
    highlights: [
      'Acessibilidade digital completa (WCAG 2.1, eMAG e Libras): Skip Links, atalhos Alt+0..4, Alto Contraste AAA, filtros de daltonismo, modo dislexia, guia de leitura, leitura em voz alta (pt-BR), VLibras e Declaração de Acessibilidade',
      'Vitrine responsiva em Vue 3 + Vite com busca, filtros, seleção de tonalidades, Consultor Virtual, sacola persistente com trava de estoque e agendamento de horários no Studio',
      'Painel administrativo completo (produtos, estoque com alerta de validade, pedidos, promoções, banners e agenda) + API segura com JWT, bcryptjs, rate limit, queries parametrizadas e Checkout Mercado Pago',
      'Validado com suíte de 48 testes automatizados aprovados (36 no Front-end e 12 no Back-end)'
    ],
    tags: ['Vue 3', 'Vite', 'Node.js', 'Express', 'MySQL', 'WCAG 2.1 / VLibras', 'JWT', 'Mercado Pago', '48 Testes'],
    demoUrl: null,
    repoUrl: null
  },
  'the-shaft': {
    category: 'Game Dev • Roblox',
    badgeClass: 'badge--violet',
    title: 'The Shaft',
    subtitle: 'Jogo cooperativo de terror e sobrevivência no Roblox (Sector 00 ao Andar -50)',
    image: 'assets/project-the-shaft.jpg',
    imageAlt: 'Lobby industrial Sector 00 do jogo The Shaft no Roblox',
    description:
      'Experiência autoral de survival horror cooperativo desenvolvida no Roblox Studio com Luau e assets 3D customizados no Blender. Os jogadores embarcam em elevadores Solo, Duo, Squad (até 4 jogadores) ou Endless Shaft enfrentando 10 entidades e eventos de lockdown na descida até o andar -50.',
    highlights: [
      'Sistemas completos em Luau: descida cooperativa por andares, eventos de Siren Lockdown, bestiário de 10 entidades e badges',
      'Chefes e monstros 3D próprios modelados e rigados no Blender com texturas PBR SurfaceAppearance (ex.: Furnace Butcher com 33 ossos)',
      'Economia de Scrap Metal, loja de lanternas/upgrades, locker de troféus, fitas forenses e HUD customizada',
      'Iluminação atmosférica industrial e foco em performance dentro dos limites de malha do Roblox'
    ],
    tags: ['Lua / Luau', 'Roblox Studio', 'Blender 3D', 'PBR', 'Game UI', 'Sistemas Co-op'],
    repoUrl: 'https://github.com/zFearX/the-shaft'
  }
};

/* ---------------------------------------------------------
   1. HEADER COM BLUR & BOTÃO VOLTAR AO TOPO
   --------------------------------------------------------- */
function initHeaderAndScroll() {
  const header = document.getElementById('header');
  const backToTop = document.getElementById('backToTop');

  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 24);
    backToTop?.classList.toggle('is-visible', y > 480);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------------------------------------------------------
   1B. BARRA DE PROGRESSO DE LEITURA NO TOPO
   --------------------------------------------------------- */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;

  let rafId = null;
  const update = () => {
    rafId = null;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollHeight)) : 0;
    bar.style.transform = `scaleX(${progress})`;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  window.addEventListener('resize', update, { passive: true });
  update();
}

/* ---------------------------------------------------------
   3B. BRILHO SPOTLIGHT NOS CARDS (ESTILO LINEAR / VERCEL)
   --------------------------------------------------------- */
function initCardSpotlight() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const cards = document.querySelectorAll('.skill-card, .project-card, .bento-card, .timeline__card');
  cards.forEach((card) => {
    card.addEventListener(
      'pointermove',
      (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--card-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--card-y', `${e.clientY - rect.top}px`);
      },
      { passive: true }
    );
  });
}

/* ---------------------------------------------------------
   2. MENU MOBILE
   --------------------------------------------------------- */
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('mobileMenu');
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.hidden = !open;
  };

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(!isExpanded);
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) setOpen(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && !menu.hidden) setOpen(false);
  });
}

/* ---------------------------------------------------------
   3. BRILHO SUTIL SEGUINDO O CURSOR
   --------------------------------------------------------- */
function initCursorSpotlight() {
  const spotlight = document.getElementById('cursorSpotlight');
  if (!spotlight) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;

  window.addEventListener(
    'pointermove',
    (e) => {
      spotlight.style.setProperty('--mouse-x', `${e.clientX}px`);
      spotlight.style.setProperty('--mouse-y', `${e.clientY}px`);
    },
    { passive: true }
  );
}

/* ---------------------------------------------------------
   4. EFEITO DE DIGITAÇÃO NO HERO
   --------------------------------------------------------- */
function initTypingEffect() {
  const el = document.getElementById('heroTyped');
  if (!el) return;

  const phrases = [
    'Interfaces Modernas',
    'Inteligência Artificial',
    'Cyber Security',
    'Aplicações Web & Games'
  ];

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = false;

  const tick = () => {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
    } else {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
    }

    let delay = isDeleting ? 42 : 78;

    if (!isDeleting && charIndex === current.length) {
      delay = 1900;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 340;
    }

    window.setTimeout(tick, delay);
  };

  window.setTimeout(() => {
    isDeleting = true;
    tick();
  }, 2200);
}

/* ---------------------------------------------------------
   5. ABAS DO CARD DE CÓDIGO NO HERO
   --------------------------------------------------------- */
function initCodeTabs() {
  const tabs = document.querySelectorAll('[data-code-tab]');
  const panels = document.querySelectorAll('[data-code-panel]');
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.codeTab;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      panels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.dataset.codePanel === target);
      });
    });
  });
}

/* ---------------------------------------------------------
   6. REVEAL SUAVE AO ROLAR A PÁGINA
   --------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const revealVisibleNow = () => {
    const vh = window.innerHeight || 800;
    elements.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 1.05 && rect.bottom > -40) {
        el.classList.add('is-visible');
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
  window.addEventListener('hashchange', () => window.setTimeout(revealVisibleNow, 120));
  window.addEventListener('load', revealVisibleNow);
  revealVisibleNow();
}

/* ---------------------------------------------------------
   7. SCROLLSPY NA NAVEGAÇÃO
   --------------------------------------------------------- */
function initScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('.nav__link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (!sections.length) return;

  const updateActiveLink = () => {
    const scrollPos = window.scrollY + window.innerHeight * 0.35;
    let activeId = null;

    for (const section of sections) {
      if (scrollPos >= section.offsetTop) {
        activeId = `#${section.id}`;
      }
    }

    if (window.scrollY < 160) {
      activeId = null;
    }

    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === activeId);
    });
  };

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();
}

/* ---------------------------------------------------------
   8. FILTRO DE PROJETOS POR CATEGORIA
   --------------------------------------------------------- */
function initProjectFilters() {
  const buttons = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('#projectsGrid .project-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      buttons.forEach((b) => b.classList.toggle('is-active', b === btn));

      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('is-visible');
        }
      });
    });
  });
}

/* ---------------------------------------------------------
   9. MODAL DE DETALHES DOS PROJETOS
   --------------------------------------------------------- */
function initProjectModal() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;

  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalMedia = document.getElementById('modalMedia');
  const modalImage = document.getElementById('modalImage');
  const modalDescription = document.getElementById('modalDescription');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalTags = document.getElementById('modalTags');
  const modalDemoLink = document.getElementById('modalDemoLink');
  const modalRepoLink = document.getElementById('modalRepoLink');
  const modalPrivateNote = document.getElementById('modalPrivateNote');

  let lastFocused = null;

  const openModal = (projectId) => {
    const project = PROJECTS_DATA[projectId];
    if (!project) return;

    lastFocused = document.activeElement;

    modalCategory.textContent = project.category;
    modalCategory.className = `badge ${project.badgeClass}`;
    modalTitle.textContent = project.title;
    modalSubtitle.textContent = project.subtitle;
    modalDescription.textContent = project.description;

    if (modalMedia && modalImage) {
      if (project.image) {
        modalImage.src = project.image;
        modalImage.alt = project.imageAlt || project.title;
        modalMedia.hidden = false;
      } else {
        modalMedia.hidden = true;
        modalImage.removeAttribute('src');
      }
    }

    modalHighlights.innerHTML = '';
    project.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = '';
    project.tags.forEach((tag) => {
      const li = document.createElement('li');
      li.textContent = tag;
      modalTags.appendChild(li);
    });

    const hasDemo = Boolean(project.demoUrl);
    const hasRepo = Boolean(project.repoUrl);

    if (modalDemoLink) {
      if (hasDemo) {
        modalDemoLink.href = project.demoUrl;
        modalDemoLink.textContent = project.demoLabel || 'Ver demo ao vivo ↗';
        modalDemoLink.hidden = false;
      } else {
        modalDemoLink.removeAttribute('href');
        modalDemoLink.hidden = true;
      }
    }

    if (modalRepoLink) {
      if (hasRepo) {
        modalRepoLink.href = project.repoUrl;
        modalRepoLink.hidden = false;
        modalRepoLink.className = hasDemo ? 'btn btn--ghost' : 'btn btn--primary';
      } else {
        modalRepoLink.removeAttribute('href');
        modalRepoLink.hidden = true;
      }
    }

    if (modalPrivateNote) {
      modalPrivateNote.hidden = hasRepo;
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal__close')?.focus();
  };

  const closeModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  };

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.openProject));
  });

  modal.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}

/* ---------------------------------------------------------
   10. COPIAR E-MAIL + TOAST
   --------------------------------------------------------- */
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('is-visible');

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 3000);
}

function initCopyEmail() {
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.copyEmail;
      if (!email) return;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement('textarea');
          temp.value = email;
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          temp.remove();
        }
        showToast('E-mail copiado para a área de transferência!');
      } catch {
        showToast('E-mail: ' + email);
      }
    });
  });
}

/* ---------------------------------------------------------
   11. FORMULÁRIO DE CONTATO (ENVIO DIRETO VIA FORMSUBMIT)
   --------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('contactSubmitBtn');
  const submitLabel = document.getElementById('contactSubmitLabel');
  const statusEl = document.getElementById('formStatus');
  if (!form) return;

  const RECIPIENT = 'pedrovictorbahiapinheiro19@gmail.com';
  const ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT}`;

  const setStatus = (type, html) => {
    if (!statusEl) return;
    statusEl.className = `form-status form-status--${type}`;
    statusEl.innerHTML = html;
    statusEl.hidden = false;
  };

  const clearStatus = () => {
    if (!statusEl) return;
    statusEl.hidden = true;
    statusEl.innerHTML = '';
  };

  const buildMailtoUrl = (name, email, subject, message) => {
    const body = `Olá Pedro!\n\nNome: ${name}\nE-mail: ${email}\n\nMensagem:\n${message}`;
    return `mailto:${RECIPIENT}?subject=${encodeURIComponent(`[Portfólio] ${subject}`)}&body=${encodeURIComponent(body)}`;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearStatus();

    // Proteção anti-spam (honeypot)
    if (form._honey && form._honey.value.trim() !== '') {
      form.reset();
      return;
    }

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !subject || !message) {
      setStatus('error', 'Por favor, preencha todos os campos antes de enviar.');
      showToast('Preencha todos os campos antes de enviar.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus('error', 'Informe um endereço de e-mail válido.');
      form.email.focus();
      return;
    }

    const mailtoUrl = buildMailtoUrl(name, email, subject, message);

    // FormSubmit exige origem http:// ou https:// (site publicado ou servidor local)
    if (window.location.protocol === 'file:') {
      setStatus(
        'info',
        `O envio direto pelo navegador funciona quando o site está publicado online (GitHub Pages / Netlify). Enquanto testa pelo arquivo local, <a href="${mailtoUrl}">clique aqui para enviar pelo seu app de e-mail</a>.`
      );
      showToast('Envio direto ativo assim que publicar online!');
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    if (submitLabel) submitLabel.textContent = 'Enviando...';

    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('email', email);
      formData.append('assunto', subject);
      formData.append('mensagem', message);
      formData.append('_subject', `[Portfólio] ${subject}`);
      formData.append('_template', 'table');
      formData.append('_captcha', 'false');

      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json'
        },
        body: formData
      });

      const data = await response.json().catch(() => ({}));
      const isSuccess = response.ok && (data.success === true || data.success === 'true');
      const serverMsg = typeof data.message === 'string' ? data.message : '';

      if (serverMsg.toLowerCase().includes('activat')) {
        setStatus(
          'info',
          'Ativação pendente: o FormSubmit enviou um e-mail de confirmação para <strong>pedrovictorbahiapinheiro19@gmail.com</strong>. Clique em <strong>Activate Form</strong> (confira também o Spam) e teste novamente!'
        );
        showToast('Confira seu Gmail para ativar o formulário!');
        return;
      }

      if (!isSuccess) {
        throw new Error(serverMsg || 'Falha ao enviar a mensagem.');
      }

      form.reset();
      setStatus(
        'success',
        'Mensagem enviada com sucesso! Obrigado pelo contato — vou responder no seu e-mail em breve.'
      );
      showToast('Mensagem enviada direto para o e-mail de Pedro!');
    } catch (err) {
      const detail = err instanceof Error && err.message ? ` (${err.message})` : '';
      setStatus(
        'error',
        `Não foi possível enviar automaticamente agora${detail}. Você pode <a href="${mailtoUrl}">enviar pelo seu app de e-mail</a> ou copiar: <strong>${RECIPIENT}</strong>.`
      );
      showToast('Erro no envio automático — alternativa disponível abaixo.');
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (submitLabel) submitLabel.textContent = 'Enviar mensagem';
    }
  });
}

/* ---------------------------------------------------------
   12. ANO ATUAL NO FOOTER
   --------------------------------------------------------- */
function initCurrentYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
