/**
 * Portfólio Profissional - Igor Carlos Dias
 * JavaScript Vanilla ES6+ (Zero Dependências)
 * Inspirado no Magic Portfolio (Once UI):
 * - Alternância de tema Dark/Light persistente
 * - Relógio em tempo real no fuso America/Sao_Paulo
 * - Scroll Spy sincronizado entre header pill e Table of Contents
 * - Scroll Reveal suave e cópia de e-mail com toast
 * - Carrossel animado de projetos (loop infinito, autoplay, swipe e dots)
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ==========================================================================
  // 1. ANO ATUAL DINÂMICO & RELÓGIO EM SÃO PAULO
  // ==========================================================================
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const clockEl = document.getElementById('liveClock');
  if (clockEl) {
    const timeFormatter = new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });

    const updateClock = () => {
      const now = new Date();
      clockEl.textContent = timeFormatter.format(now);
      clockEl.setAttribute('datetime', now.toISOString());
    };

    updateClock();
    setInterval(updateClock, 1000);
  }

  // ==========================================================================
  // 2. THEME SWITCHER (DARK AMOLED / LIGHT) & LANGUAGE SLIDE (PT / EN)
  // ==========================================================================
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeToggleIcon = document.getElementById('themeToggleIcon');
  const themeColorMeta = document.getElementById('themeColorMeta');
  const langSlideBtn = document.getElementById('langSlideBtn');

  let currentLang = document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'pt';

  const I18N = {
    pt: {
      'doc.title': 'Igor Carlos Dias | Analista de Sistemas & Desenvolvedor Back-End',
      'skip': 'Pular para o conteúdo principal',
      'nav.home': 'Início',
      'nav.about': 'Sobre',
      'nav.exp': 'Experiência',
      'nav.projects': 'Projetos',
      'nav.skills': 'Skills',
      'nav.edu': 'Formação',
      'nav.contact': 'Contato',
      'toc.intro': 'Introdução',
      'toc.skills': 'Competências',
      'rail.location': 'São Paulo, Brasil',
      'rail.available': 'Disponível para oportunidades',
      'lang.pt': 'Português',
      'lang.en': 'Inglês',
      'lang.pt.level': 'Nativo / Fluente',
      'lang.en.level': 'Intermediário • Leitura técnica e documentação',
      'hero.resume': 'Baixar currículo (PDF)',
      'hero.copyEmail': 'Copiar e-mail',
      'hero.viewProjects': 'Ver projetos',
      'about.body': 'Olá! Me chamo <strong>Igor Carlos Dias</strong>, sou profissional de Tecnologia da Informação com <strong>+5 anos de experiência</strong> na área e atuação entre <strong>bancos de dados, integração de sistemas, desenvolvimento de software, infraestrutura e redes</strong>.',
      'exp.eyebrow': 'Trajetória',
      'exp.title': 'Experiência profissional',
      'exp.subtitle': 'Atuação em infraestrutura corporativa, suporte enterprise e implantação de sistemas de manufatura.',
      'exp.current': 'Atual',
      'exp.gtr.role': 'Analista de Sistemas MES • São Paulo, SP',
      'exp.gtr.period': 'Dez 2022 — Presente',
      'exp.gtr.intro': 'Otimização e sustentação de <strong>MES fabril</strong> em ambiente industrial crítico, garantindo alta disponibilidade da linha de produção.',
      'exp.gtr.b1': '<strong>Sustentação MES:</strong> otimização e sustentação de MES fabril, reduzindo tempo de parada via diagnóstico ágil de incidentes e estabilização de rotinas críticas.',
      'exp.gtr.b2': '<strong>SQL Server:</strong> refatoração de procedures e queries em SQL Server, acelerando relatórios analíticos, consistência fabril e tempo de resposta das bases.',
      'exp.gtr.b3': '<strong>Integração MES &amp; ERP:</strong> integração de alta disponibilidade entre MES e ERP via APIs REST e rotinas ETL, blindando o fluxo de dados e reduzindo falhas manuais.',
      'exp.gtr.b4': '<strong>Automação &amp; Deploy:</strong> automação de pipelines com Node-RED e scripts, mitigando gargalos operacionais e orquestrando o deploy ágil de APIs e aplicações no IIS.',
      'tag.mes': 'Sistemas MES',
      'exp.dell.role': 'Analista de T.I. • Remoto / Híbrido',
      'exp.dell.period': 'Jan 2021 — Set 2022',
      'exp.dell.intro': 'Suporte técnico N2 avançado para clientes corporativos de grande porte em ambientes multiplataforma.',
      'exp.dell.b1': 'Suporte N2 ágil multiplataforma Windows e Linux, reduzindo tempo de downtime via triagem técnica precisa.',
      'exp.dell.b2': 'Resolução analítica de falhas críticas em hardware, SO e softwares corporativos.',
      'exp.dell.b3': 'Diagnóstico avançado em redes LAN, WAN e Wi-Fi, garantindo estabilidade de tráfego.',
      'exp.dell.b4': 'Padronização no provisionamento, updates e hardening de endpoints e softwares.',
      'exp.dell.b5': 'Gestão de incidentes sob framework ITIL, garantindo conformidade rigorosa aos SLAs.',
      'tag.entSupport': 'Suporte Enterprise',
      'tag.tcpip': 'Redes TCP/IP',
      'exp.hp.role': 'Analista de Suporte de T.I. • São Paulo, SP',
      'exp.hp.period': 'Fev 2018 — Jun 2018',
      'exp.hp.intro': 'Atendimento especializado a usuários de equipamentos e soluções corporativas HP.',
      'exp.hp.b1': 'Diagnóstico remoto de falhas em hardware, firmware e periféricos.',
      'exp.hp.b2': 'Instalação, recuperação e configuração de sistemas operacionais e drivers.',
      'exp.hp.b3': 'Orientação técnica e prevenção de incidentes operacionais.',
      'tag.hwDiag': 'Diagnóstico de Hardware',
      'tag.os': 'Sistemas Operacionais',
      'tag.remoteSupport': 'Suporte Remoto',
      'tag.incMgmt': 'Gestão de Incidentes',
      'proj.eyebrow': 'Trabalho & Estudo de Caso',
      'proj.title': 'Projetos em destaque',
      'proj.subtitle': 'Aplicações reais criadas para resolver problemas concretos. Onde há demonstração online, você pode testar na hora.',
      'proj.visit': 'Acessar projeto',
      'proj.download': 'Baixar',
      'proj.discuss': 'Falar sobre o projeto',
      'proj.demo': 'Testar demo',
      'proj.code': 'Código',
      'proj.repo': 'Ver repositório',
      'proj.cc.kind': 'Finanças pessoais',
      'proj.cc.desc': 'Organiza as finanças pessoais na regra <strong>60/30/10</strong> (essenciais, pessoais e reserva). Regra personalizável por usuário. Lê automaticamente a fatura do Nubank e gera um score da fatura com <strong>inteligência artificial</strong>.',
      'proj.bio.kind': 'Ciência cidadã • Mapas',
      'proj.bio.desc': 'Mapa interativo de biodiversidade: pesquise qualquer animal ou planta e veja <strong>onde ela já foi observada no mundo</strong>, com fotos e dados abertos do iNaturalist.',
      'proj.iss.kind': 'Tempo real • Espaço',
      'proj.iss.title': 'Rastreador da Estação Espacial',
      'proj.iss.desc': 'Painel que mostra <strong>em tempo real onde a Estação Espacial Internacional (ISS) está</strong>, com altitude, velocidade e rota estimada em um mapa.',
      'tag.publicApi': 'API pública',
      'proj.sr.kind': 'Windows • Android',
      'proj.sr.desc': 'Transforma o <strong>celular Android em controle do PC com Windows</strong>: abre jogos e soma o tempo jogado, funciona como trackpad e teclado, ajusta o volume, envia arquivos e liga o computador pela rede (Wake-on-LAN).',
      'proj.bf.kind': 'Mod de Jogo • Unreal Engine',
      'proj.bf.desc': 'Mod para <strong>Dragon Ball: Sparking! ZERO</strong> que altera dinamicamente a postura dos personagens para uma animação de <strong>cansaço/ofegante</strong> ao atingir a última barra de vida (vermelha), 100% visual e compatível com todo o elenco.',
      'proj.eb.kind': 'Automação • Natureza',
      'proj.eb.desc': 'Envia <strong>alertas no Telegram</strong> quando uma ave é avistada na região escolhida, usando os dados públicos do eBird (Cornell Lab of Ornithology).',
      'proj.cv.kind': 'Site institucional',
      'proj.cv.desc': 'Site para uma academia, com <strong>design responsivo</strong> e carregamento rápido, pensado para funcionar bem tanto no celular quanto no computador.',
      'skills.eyebrow': 'Stack & Especialidades',
      'skills.title': 'Principais competências',
      'skills.subtitle': 'Tecnologias, bancos de dados, ferramentas industriais e práticas aplicadas em produção.',
      'skills.g1.title': 'Programação & dados',
      'skills.g1.desc': 'Desenvolvimento back-end, modelagem relacional/NoSQL, APIs REST e integração com IA.',
      'skills.g2.title': 'Automação & indústria',
      'skills.g2.desc': 'Orquestração de processos de chão de fábrica, mensageria entre ERP e MES e conteinerização.',
      'skills.g3.desc': 'Interfaces web responsivas, painéis em tempo real e mapas georreferenciados.',
      'skills.g4.title': 'Infraestrutura & métodos',
      'skills.g4.desc': 'Observabilidade, redes corporativas, bancos na nuvem e entrega ágil orientada a SLA.',
      'edu.eyebrow': 'Formação',
      'edu.title': 'Formação acadêmica & pilares',
      'edu.subtitle': 'A combinação entre tecnologia da informação e a visão científica da natureza.',
      'edu.s1.meta': 'Tecnologia • 2023 — 2025',
      'edu.s1.title': 'Análise e Desenvolvimento de Sistemas',
      'edu.s1.school': 'USJT • Universidade São Judas Tadeu',
      'edu.s1.desc': 'Engenharia de software, modelagem de banco de dados, arquitetura de sistemas e boas práticas de desenvolvimento.',
      'edu.s2.meta': 'Pós-graduação • 2020 — 2022',
      'edu.s2.title': 'Recuperação e Manejo de Fauna e Flora',
      'edu.s2.school': 'UNISA • Universidade Santo Amaro',
      'edu.s2.desc': 'Metodologias analíticas, coleta e amostragem de dados quantitativos de biodiversidade.',
      'edu.s3.meta': 'Bacharelado • 2016 — 2020',
      'edu.s3.title': 'Ciências Biológicas',
      'edu.s3.school': 'UNINOVE • Universidade Nove de Julho',
      'edu.s3.desc': 'Método científico, estatística aplicada e pensamento crítico para resolver problemas com evidências.',
      'edu.langs': 'Idiomas',
      'edu.pillars': 'Pilares de atuação',
      'edu.p1': '<strong>Rigor investigativo:</strong> facilidade para encontrar a causa de problemas complexos em infraestrutura e código.',
      'edu.p2': '<strong>Resiliência em missão crítica:</strong> experiência com sistemas que operam 24/7 em linhas de produção.',
      'edu.p3': '<strong>Aprendizado contínuo:</strong> foco constante em novas tecnologias e padrões de arquitetura.',
      'contact.eyebrow': 'Contato',
      'contact.title': 'Vamos conversar?',
      'contact.desc': 'Aberto a oportunidades como Analista de Sistemas e Desenvolvedor Back-End. Fique à vontade para entrar em contato por qualquer um dos canais abaixo.',
      'contact.clipboard': 'Área de transferência',
      'footer.top': 'Topo',
      'footer.topAria': 'Voltar ao início da página',
      'toast.copied': 'E-mail copiado para a área de transferência!'
    },
    en: {
      'doc.title': 'Igor Carlos Dias | Systems Analyst & Back-End Developer',
      'skip': 'Skip to main content',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.exp': 'Experience',
      'nav.projects': 'Projects',
      'nav.skills': 'Skills',
      'nav.edu': 'Education',
      'nav.contact': 'Contact',
      'toc.intro': 'Introduction',
      'toc.skills': 'Skills',
      'rail.location': 'São Paulo, Brazil',
      'rail.available': 'Available for opportunities',
      'lang.pt': 'Portuguese',
      'lang.en': 'English',
      'lang.pt.level': 'Native / Fluent',
      'lang.en.level': 'Intermediate • Technical reading & documentation',
      'hero.resume': 'Download Resume (PDF)',
      'hero.copyEmail': 'Copy email',
      'hero.viewProjects': 'View projects',
      'about.body': 'Hello! My name is <strong>Igor Carlos Dias</strong>, I am an Information Technology professional with <strong>5+ years of experience</strong> in the field, working across <strong>databases, systems integration, software development, infrastructure, and networks</strong>.',
      'exp.eyebrow': 'Career',
      'exp.title': 'Work Experience',
      'exp.subtitle': 'Background in corporate infrastructure, enterprise support, and manufacturing execution systems.',
      'exp.current': 'Current',
      'exp.gtr.role': 'MES Systems Analyst • São Paulo, SP',
      'exp.gtr.period': 'Dec 2022 — Present',
      'exp.gtr.intro': 'Optimization and support of <strong>manufacturing MES</strong> in critical industrial environments, ensuring high production line availability.',
      'exp.gtr.b1': '<strong>MES Sustainment:</strong> optimization and support of manufacturing MES, reducing downtime through agile incident diagnosis and stabilization of critical routines.',
      'exp.gtr.b2': '<strong>SQL Server:</strong> refactoring of stored procedures and queries in SQL Server, accelerating analytical reports, manufacturing consistency, and database response times.',
      'exp.gtr.b3': '<strong>MES &amp; ERP Integration:</strong> high-availability integration between MES and ERP via REST APIs and ETL routines, safeguarding data flow and reducing manual errors.',
      'exp.gtr.b4': '<strong>Automation &amp; Deploy:</strong> pipeline automation with Node-RED and scripts, mitigating operational bottlenecks and orchestrating agile deployment of APIs and apps on IIS.',
      'tag.mes': 'MES Systems',
      'exp.dell.role': 'IT Analyst • Remote / Hybrid',
      'exp.dell.period': 'Jan 2021 — Sep 2022',
      'exp.dell.intro': 'Advanced N2 technical support for large enterprise clients across multiplatform environments.',
      'exp.dell.b1': 'Agile N2 multiplatform Windows and Linux support, reducing downtime through accurate technical triage.',
      'exp.dell.b2': 'Analytical resolution of critical failures in hardware, OS, and corporate software.',
      'exp.dell.b3': 'Advanced diagnostics across LAN, WAN, and Wi-Fi networks, ensuring traffic stability.',
      'exp.dell.b4': 'Standardization in provisioning, updates, and hardening of endpoints and software.',
      'exp.dell.b5': 'Incident management under the ITIL framework, ensuring strict SLA compliance.',
      'tag.entSupport': 'Enterprise Support',
      'tag.tcpip': 'TCP/IP Networks',
      'exp.hp.role': 'IT Support Analyst • São Paulo, SP',
      'exp.hp.period': 'Feb 2018 — Jun 2018',
      'exp.hp.intro': 'Specialized technical support for users of HP corporate hardware and enterprise solutions.',
      'exp.hp.b1': 'Remote diagnostics of hardware, firmware, and peripheral failures.',
      'exp.hp.b2': 'Installation, recovery, and configuration of operating systems and drivers.',
      'exp.hp.b3': 'Technical guidance and prevention of operational incidents.',
      'tag.hwDiag': 'Hardware Diagnostics',
      'tag.os': 'Operating Systems',
      'tag.remoteSupport': 'Remote Support',
      'tag.incMgmt': 'Incident Management',
      'proj.eyebrow': 'Work & Case Studies',
      'proj.title': 'Featured Projects',
      'proj.subtitle': 'Real-world applications built to solve concrete problems. Where a live demo is available, you can try it right away.',
      'proj.visit': 'Visit project',
      'proj.download': 'Download',
      'proj.discuss': 'Discuss project',
      'proj.demo': 'Live demo',
      'proj.code': 'Code',
      'proj.repo': 'View repository',
      'proj.cc.kind': 'Personal finance',
      'proj.cc.desc': 'Organizes personal finances using the <strong>60/30/10 rule</strong> (essentials, personal, and savings). The rule can be customized per user. Automatically reads Nubank credit card statements and generates a statement score with <strong>artificial intelligence</strong>.',
      'proj.bio.kind': 'Citizen science • Maps',
      'proj.bio.desc': 'Interactive biodiversity map: search for any animal or plant and see <strong>where it has been observed worldwide</strong>, with photos and open data from iNaturalist.',
      'proj.iss.kind': 'Real-time • Space',
      'proj.iss.title': 'International Space Station Tracker',
      'proj.iss.desc': 'Real-time dashboard showing <strong>where the International Space Station (ISS) is</strong>, including altitude, speed, and estimated orbital path on a map.',
      'tag.publicApi': 'Public API',
      'proj.sr.kind': 'Windows • Android',
      'proj.sr.desc': 'Turns an <strong>Android phone into a remote for a Windows PC</strong>: launches games and tracks playtime, works as a trackpad and keyboard, adjusts the volume, sends files, and powers on the computer over the network (Wake-on-LAN).',
      'proj.bf.kind': 'Game Mod • Unreal Engine',
      'proj.bf.desc': 'Mod for <strong>Dragon Ball: Sparking! ZERO</strong> that dynamically switches character stance to an <strong>exhausted/panting</strong> animation on the final red health bar, 100% visual and compatible with the entire roster.',
      'proj.eb.kind': 'Automation • Nature',
      'proj.eb.desc': 'Sends <strong>Telegram alerts</strong> whenever a bird species is spotted in your chosen region, powered by public eBird data (Cornell Lab of Ornithology).',
      'proj.cv.kind': 'Corporate website',
      'proj.cv.desc': 'Website for a fitness center featuring <strong>responsive design</strong> and fast loading, engineered to work seamlessly on mobile and desktop.',
      'skills.eyebrow': 'Stack & Expertise',
      'skills.title': 'Core Technical Skills',
      'skills.subtitle': 'Technologies, databases, industrial tools, and practices applied in production.',
      'skills.g1.title': 'Programming & Data',
      'skills.g1.desc': 'Back-end development, relational/NoSQL modeling, REST APIs, and AI integration.',
      'skills.g2.title': 'Automation & Industry',
      'skills.g2.desc': 'Shop-floor process orchestration, ERP-MES messaging, and containerization.',
      'skills.g3.desc': 'Responsive web interfaces, real-time dashboards, and georeferenced maps.',
      'skills.g4.title': 'Infrastructure & Methods',
      'skills.g4.desc': 'Observability, corporate networking, cloud databases, and SLA-driven agile delivery.',
      'edu.eyebrow': 'Education',
      'edu.title': 'Academic Background & Pillars',
      'edu.subtitle': 'Combining information technology with a scientific perspective on nature.',
      'edu.s1.meta': 'Technology • 2023 — 2025',
      'edu.s1.title': 'Systems Analysis and Development',
      'edu.s1.school': 'USJT • São Judas Tadeu University',
      'edu.s1.desc': 'Software engineering, database modeling, systems architecture, and development best practices.',
      'edu.s2.meta': 'Postgraduate • 2020 — 2022',
      'edu.s2.title': 'Fauna and Flora Recovery and Management',
      'edu.s2.school': 'UNISA • Santo Amaro University',
      'edu.s2.desc': 'Analytical methodologies, quantitative biodiversity data collection, and sampling.',
      'edu.s3.meta': 'Bachelor’s Degree • 2016 — 2020',
      'edu.s3.title': 'Biological Sciences',
      'edu.s3.school': 'UNINOVE • Nove de Julho University',
      'edu.s3.desc': 'Scientific method, applied statistics, and evidence-based critical thinking for problem solving.',
      'edu.langs': 'Languages',
      'edu.pillars': 'Core Pillars',
      'edu.p1': '<strong>Investigative rigor:</strong> strong ability to pinpoint root causes of complex issues in infrastructure and code.',
      'edu.p2': '<strong>Mission-critical resilience:</strong> hands-on experience with 24/7 systems operating on production lines.',
      'edu.p3': '<strong>Continuous learning:</strong> constant focus on emerging technologies and architecture patterns.',
      'contact.eyebrow': 'Contact',
      'contact.title': "Let's talk?",
      'contact.desc': 'Open to opportunities as a Systems Analyst and Back-End Developer. Feel free to reach out through any of the channels below.',
      'contact.clipboard': 'Clipboard',
      'footer.top': 'Top',
      'footer.topAria': 'Back to top of page',
      'toast.copied': 'Email copied to clipboard!'
    }
  };

  const applyTheme = (theme) => {
    const resolved = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', resolved);

    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', resolved === 'light' ? '#cfd4dc' : '#000000');
    }
    if (themeToggleIcon) {
      themeToggleIcon.className = resolved === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
    if (themeToggleBtn) {
      const nextLabel = currentLang === 'en'
        ? (resolved === 'dark' ? 'Switch to light mode' : 'Switch to dark mode')
        : (resolved === 'dark' ? 'Alternar para modo claro' : 'Alternar para modo escuro');
      themeToggleBtn.setAttribute('aria-label', nextLabel);
      themeToggleBtn.setAttribute('title', nextLabel);
    }
  };

  const updateNavGlider = () => {
    const dock = document.getElementById('headerNavDock');
    const glider = document.getElementById('navGlider');
    if (!dock || !glider) return;

    const activeLink = dock.querySelector('.pill-nav-link.active');
    if (!activeLink) {
      glider.style.opacity = '0';
      return;
    }

    const x = activeLink.offsetLeft;
    const w = activeLink.offsetWidth;
    glider.style.width = `${w}px`;
    glider.style.transform = `translate3d(${x}px, 0, 0)`;
    glider.style.opacity = '1';
  };

  const applyLanguage = (lang) => {
    currentLang = lang === 'en' ? 'en' : 'pt';
    const dict = I18N[currentLang];

    document.documentElement.setAttribute('data-lang', currentLang);
    document.documentElement.setAttribute('lang', currentLang === 'en' ? 'en' : 'pt-BR');
    document.title = dict['doc.title'];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (dict[key] !== undefined) el.setAttribute('title', dict[key]);
    });

    if (langSlideBtn) {
      langSlideBtn.setAttribute('aria-checked', currentLang === 'en' ? 'true' : 'false');
      langSlideBtn.setAttribute(
        'aria-label',
        currentLang === 'en' ? 'Traduzir portfólio para português' : 'Translate portfolio to English'
      );
    }

    applyTheme(document.documentElement.getAttribute('data-theme') || 'dark');
    window.requestAnimationFrame(updateNavGlider);
  };

  applyLanguage(currentLang);

  if (langSlideBtn) {
    langSlideBtn.addEventListener('click', () => {
      const nextLang = currentLang === 'pt' ? 'en' : 'pt';
      applyLanguage(nextLang);
      try {
        localStorage.setItem('portfolio-lang', nextLang);
      } catch (e) {
        // Ignora caso o storage esteja bloqueado
      }
    });
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('portfolio-theme', next);
      } catch (e) {
        // Ignora caso o storage esteja bloqueado
      }
    });
  }

  // ==========================================================================
  // 3. SCROLL SPY (HEADER PILL + TABLE OF CONTENTS)
  // ==========================================================================
  const navLinks = document.querySelectorAll('.pill-nav-link[data-section], .toc-link[data-section]');
  const trackedIds = ['home', 'sobre', 'exp', 'projetos', 'competencias', 'formacao', 'contato'];
  const trackedEls = trackedIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const updateActiveSection = () => {
    const probeY = window.scrollY + 180;
    let currentId = 'home';

    for (const el of trackedEls) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (probeY >= top) {
        currentId = el.id;
      }
    }

    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
    if (nearBottom) {
      currentId = 'contato';
    }

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('data-section') === currentId);
    });
    updateNavGlider();
  };

  window.addEventListener('resize', updateNavGlider, { passive: true });

  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
      updateActiveSection();
      scrollTicking = false;
    });
  }, { passive: true });

  updateActiveSection();

  // ==========================================================================
  // 4. SCROLL REVEAL SUAVE
  // ==========================================================================
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // ==========================================================================
  // 5. CÓPIA RÁPIDA DE E-MAIL COM FEEDBACK VISUAL (TOAST)
  // ==========================================================================
  const emailToCopy = 'igor.carlos96@hotmail.com';
  const copyBtns = [
    document.getElementById('heroCopyEmailBtn'),
    document.getElementById('footerCopyEmailBtn')
  ].filter(Boolean);

  const toast = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');
  let toastTimer = null;

  const showToast = (message) => {
    if (!toast) return;
    if (toastMessage) toastMessage.textContent = message;
    toast.classList.add('show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  };

  const copyEmailToClipboard = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(emailToCopy);
      } else {
        const tempTextArea = document.createElement('textarea');
        tempTextArea.value = emailToCopy;
        tempTextArea.style.position = 'fixed';
        tempTextArea.style.left = '-9999px';
        document.body.appendChild(tempTextArea);
        tempTextArea.select();
        document.execCommand('copy');
        document.body.removeChild(tempTextArea);
      }
      showToast(I18N[currentLang]['toast.copied']);
    } catch (err) {
      console.error('Falha ao copiar:', err);
      showToast('E-mail: ' + emailToCopy);
    }
  };

  copyBtns.forEach((btn) => btn.addEventListener('click', copyEmailToClipboard));

  // ==========================================================================
  // 6. BOTÃO VOLTAR AO TOPO & SMOOTH SCROLL
  // ==========================================================================
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || !targetId) return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = targetId === '#home' ? 120 : 80;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = Math.max(0, elementPosition + window.scrollY - headerOffset);

        window.scrollTo({
          top: offsetPosition,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
      }
    });
  });

  // ==========================================================================
  // 7. CARROSSEL ANIMADO DE PROJETOS (LOOP INFINITO, AUTOPLAY, SWIPE & DOTS)
  // ==========================================================================
  const initProjectsCarousel = () => {
    const carousel = document.getElementById('projectsCarousel');
    const viewport = document.getElementById('carouselViewport');
    const track = document.getElementById('projectsGrid');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    const toggleBtn = document.getElementById('carouselToggle');
    const dotsWrap = document.getElementById('carouselDots');
    const counterEl = document.getElementById('carouselCounter');

    if (!carousel || !viewport || !track) return;

    const origSlides = Array.from(track.children);
    const total = origSlides.length;
    if (total === 0) return;

    const AUTOPLAY_MS = 4200;
    const CLONES = Math.min(2, total);

    const headClones = origSlides.slice(-CLONES).map((el) => {
      const clone = el.cloneNode(true);
      clone.classList.add('is-clone');
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('a, button').forEach((focusable) => focusable.setAttribute('tabindex', '-1'));
      return clone;
    });
    const tailClones = origSlides.slice(0, CLONES).map((el) => {
      const clone = el.cloneNode(true);
      clone.classList.add('is-clone');
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('a, button').forEach((focusable) => focusable.setAttribute('tabindex', '-1'));
      return clone;
    });

    headClones.forEach((clone) => track.insertBefore(clone, track.firstChild));
    tailClones.forEach((clone) => track.appendChild(clone));

    const allSlides = Array.from(track.children);
    let trackIndex = CLONES;
    let isAnimating = false;
    let snapTimer = null;

    let userPaused = prefersReducedMotion;
    let hoverPaused = false;
    let remainingMs = AUTOPLAY_MS;
    let lastTickStart = 0;
    let autoplayTimer = null;

    const dots = [];
    if (dotsWrap) {
      dotsWrap.innerHTML = '';
      for (let i = 0; i < total; i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Ir para o projeto ${i + 1} de ${total}`);
        dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
        dot.addEventListener('click', () => {
          goToRealIndex(i);
          restartAutoplay();
        });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      }
    }

    const getLogicalIndex = () => ((trackIndex - CLONES) % total + total) % total;

    const getStepPx = () => {
      const firstSlide = allSlides[0];
      if (!firstSlide) return 0;
      const slideWidth = firstSlide.getBoundingClientRect().width;
      const gap = parseFloat(window.getComputedStyle(track).gap) || 0;
      return slideWidth + gap;
    };

    const setTrackPosition = (instant = false, dragOffsetPx = 0) => {
      const step = getStepPx();
      const x = -(trackIndex * step) + dragOffsetPx;
      if (instant) {
        track.classList.add('no-transition');
        track.style.transform = `translate3d(${x}px, 0, 0)`;
        void track.offsetWidth;
        track.classList.remove('no-transition');
      } else {
        track.style.transform = `translate3d(${x}px, 0, 0)`;
      }
    };

    const updateUI = (resetDotAnimation = false) => {
      const logical = getLogicalIndex();

      if (counterEl) {
        const currentStr = String(logical + 1).padStart(2, '0');
        const totalStr = String(total).padStart(2, '0');
        counterEl.textContent = `${currentStr} / ${totalStr}`;
      }

      dots.forEach((dot, idx) => {
        const isActive = idx === logical;
        if (isActive && resetDotAnimation) {
          dot.classList.remove('active');
          void dot.offsetWidth;
        }
        dot.classList.toggle('active', isActive);
        dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    };

    const finishTransitionIfNeeded = () => {
      clearTimeout(snapTimer);
      isAnimating = false;
      if (trackIndex < CLONES) {
        trackIndex += total;
        setTrackPosition(true);
      } else if (trackIndex >= CLONES + total) {
        trackIndex -= total;
        setTrackPosition(true);
      }
    };

    const moveBy = (delta) => {
      if (isAnimating) finishTransitionIfNeeded();
      isAnimating = true;
      trackIndex += delta;
      setTrackPosition(prefersReducedMotion);
      updateUI(true);

      clearTimeout(snapTimer);
      snapTimer = setTimeout(finishTransitionIfNeeded, prefersReducedMotion ? 20 : 720);
    };

    const goToRealIndex = (targetLogical) => {
      const currentLogical = getLogicalIndex();
      if (targetLogical === currentLogical) return;
      moveBy(targetLogical - currentLogical);
    };

    track.addEventListener('transitionend', (e) => {
      if (e.target !== track || e.propertyName !== 'transform') return;
      finishTransitionIfNeeded();
    });

    const isEffectivelyPaused = () => userPaused || hoverPaused || document.hidden;

    const syncPauseVisual = () => {
      carousel.classList.toggle('is-paused', isEffectivelyPaused());
      if (toggleBtn) {
        toggleBtn.classList.toggle('is-paused', userPaused);
        toggleBtn.setAttribute('aria-label', userPaused ? 'Retomar rotação automática' : 'Pausar rotação automática');
        const icon = toggleBtn.querySelector('i');
        if (icon) {
          icon.className = userPaused ? 'fa-solid fa-play' : 'fa-solid fa-pause';
        }
      }
    };

    const scheduleNextTick = () => {
      clearTimeout(autoplayTimer);
      if (isEffectivelyPaused()) return;
      lastTickStart = performance.now();
      autoplayTimer = setTimeout(() => {
        remainingMs = AUTOPLAY_MS;
        moveBy(1);
        scheduleNextTick();
      }, remainingMs);
    };

    const pauseAutoplayClock = () => {
      if (autoplayTimer) {
        clearTimeout(autoplayTimer);
        autoplayTimer = null;
        const elapsed = performance.now() - lastTickStart;
        remainingMs = Math.max(250, remainingMs - elapsed);
      }
      syncPauseVisual();
    };

    const resumeAutoplayClock = () => {
      syncPauseVisual();
      if (!isEffectivelyPaused()) {
        scheduleNextTick();
      }
    };

    const restartAutoplay = () => {
      clearTimeout(autoplayTimer);
      autoplayTimer = null;
      remainingMs = AUTOPLAY_MS;
      updateUI(true);
      syncPauseVisual();
      if (!isEffectivelyPaused()) {
        scheduleNextTick();
      }
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        moveBy(-1);
        restartAutoplay();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        moveBy(1);
        restartAutoplay();
      });
    }
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        userPaused = !userPaused;
        if (userPaused) pauseAutoplayClock();
        else resumeAutoplayClock();
      });
    }

    carousel.addEventListener('mouseenter', () => {
      hoverPaused = true;
      pauseAutoplayClock();
    });
    carousel.addEventListener('mouseleave', () => {
      hoverPaused = false;
      resumeAutoplayClock();
    });
    carousel.addEventListener('focusin', () => {
      hoverPaused = true;
      pauseAutoplayClock();
    });
    carousel.addEventListener('focusout', (e) => {
      if (!carousel.contains(e.relatedTarget)) {
        hoverPaused = false;
        resumeAutoplayClock();
      }
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) pauseAutoplayClock();
      else resumeAutoplayClock();
    });

    const projetosSection = document.getElementById('projetos');
    if (projetosSection) {
      projetosSection.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          moveBy(-1);
          restartAutoplay();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          moveBy(1);
          restartAutoplay();
        }
      });
    }

    let pointerDown = false;
    let startX = 0;
    let startY = 0;
    let deltaX = 0;
    let isHorizontalDrag = false;
    let suppressNextClick = false;

    viewport.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.target.closest('a, button')) return;
      if (isAnimating) finishTransitionIfNeeded();

      pointerDown = true;
      isHorizontalDrag = false;
      startX = e.clientX;
      startY = e.clientY;
      deltaX = 0;
      hoverPaused = true;
      pauseAutoplayClock();
    });

    window.addEventListener('pointermove', (e) => {
      if (!pointerDown) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (!isHorizontalDrag) {
        if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
          isHorizontalDrag = true;
          viewport.classList.add('is-dragging');
          track.classList.add('no-transition');
        } else if (Math.abs(dy) > 12) {
          pointerDown = false;
          return;
        } else {
          return;
        }
      }

      deltaX = dx;
      setTrackPosition(true, deltaX);
    }, { passive: true });

    const endDrag = () => {
      if (!pointerDown) return;
      pointerDown = false;
      viewport.classList.remove('is-dragging');
      track.classList.remove('no-transition');

      if (isHorizontalDrag) {
        suppressNextClick = true;
        setTimeout(() => { suppressNextClick = false; }, 80);

        const threshold = Math.min(90, getStepPx() * 0.18);
        if (deltaX < -threshold) {
          moveBy(1);
          restartAutoplay();
        } else if (deltaX > threshold) {
          moveBy(-1);
          restartAutoplay();
        } else {
          setTrackPosition(false, 0);
        }
      }

      hoverPaused = carousel.matches(':hover');
      resumeAutoplayClock();
    };

    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    viewport.addEventListener('click', (e) => {
      if (suppressNextClick) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        finishTransitionIfNeeded();
        setTrackPosition(true);
      }, 100);
    }, { passive: true });

    setTrackPosition(true);
    updateUI(true);
    syncPauseVisual();
    scheduleNextTick();
  };

  initProjectsCarousel();
});
