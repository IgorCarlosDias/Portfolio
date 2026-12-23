/**
 * Portfólio - Igor Carlos Dias
 * JavaScript puro, sem dependências:
 * tema, idioma, menu lateral, fundo WebGL, abas, projetos,
 * rolagem suave, linha do tempo e formulário que monta um e-mail.
 */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EMAIL = 'igor.carlos96@hotmail.com';

  const store = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      // Storage bloqueado: a preferência vale só para esta visita
    }
  };

  // ==========================================================================
  // 1. TEXTOS (PT / EN)
  // ==========================================================================
  const I18N = {
    pt: {
      'doc.title': 'Igor Carlos Dias | Analista de Sistemas & Desenvolvedor Back-End',
      'skip': 'Pular para o conteúdo principal',
      'nav.home': 'Início',
      'nav.about': 'Sobre',
      'nav.exp': 'Experiência',
      'nav.projects': 'Projetos',
      'nav.skills': 'Competências',
      'nav.edu': 'Formação',
      'nav.contact': 'Contato',
      'rail.location': 'São Paulo, Brasil',
      'rail.available': 'Disponível para oportunidades',
      'lang.pt': 'Português',
      'lang.en': 'Inglês',
      'lang.pt.level': 'Nativo / Fluente',
      'lang.en.level': 'Intermediário • Leitura técnica e documentação',
      'hero.resume': 'Baixar currículo (PDF)',
      'hero.copyEmail': 'Copiar e-mail',
      'about.body': 'Olá! Me chamo <strong>Igor Carlos Dias</strong>, sou profissional de Tecnologia da Informação com <strong>+5 anos de experiência</strong> na área e atuação entre <strong>bancos de dados, integração de sistemas, desenvolvimento de software, infraestrutura e redes</strong>.',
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
      'proj.subtitle': 'Aplicações reais criadas para resolver problemas concretos. Onde há demonstração online, você pode testar na hora.',
      'proj.visit': 'Acessar projeto',
      'proj.download': 'Baixar',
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
      'skills.subtitle': 'Tecnologias, bancos de dados, ferramentas industriais e práticas aplicadas em produção.',
      'skills.g1.title': 'Programação & dados',
      'skills.g1.desc': 'Desenvolvimento back-end, modelagem relacional/NoSQL, APIs REST e integração com IA.',
      'skills.g2.title': 'Automação & indústria',
      'skills.g2.desc': 'Orquestração de processos de chão de fábrica, mensageria entre ERP e MES e conteinerização.',
      'skills.g3.desc': 'Interfaces web responsivas, painéis em tempo real e mapas georreferenciados.',
      'skills.g4.title': 'Infraestrutura & métodos',
      'skills.g4.desc': 'Observabilidade, redes corporativas, bancos na nuvem e entrega ágil orientada a SLA.',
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
      'edu.p1': '<strong>Rigor investigativo:</strong> facilidade para encontrar a causa de problemas complexos em infraestrutura e código.',
      'edu.p2': '<strong>Resiliência em missão crítica:</strong> experiência com sistemas que operam 24/7 em linhas de produção.',
      'edu.p3': '<strong>Aprendizado contínuo:</strong> foco constante em novas tecnologias e padrões de arquitetura.',
      'contact.title': 'Vamos conversar?',
      'contact.desc': 'Aberto a oportunidades como Analista de Sistemas e Desenvolvedor Back-End. Fique à vontade para entrar em contato por qualquer um dos canais abaixo.',
      'footer.topAria': 'Voltar ao início da página',
      'toast.copied': 'E-mail copiado para a área de transferência!',
      'menu.title': 'Navegação',
      'menu.open': 'Abrir menu',
      'menu.close': 'Fechar menu',
      'footer.social': 'Redes',
      'hero.role': 'Analista de Sistemas MES e Desenvolvedor Back-End',
      'hero.talk': 'Fale comigo',
      'hero.rot': 'Trabalho com',
      'hero.rot.1': 'SQL Server',
      'hero.rot.2': 'integração MES e ERP',
      'hero.rot.3': 'Python e APIs REST',
      'hero.rot.4': 'Node-RED e automação',
      'about.tabs': 'Sobre mim',
      'about.summary': 'Resumo',
      'about.pillars': 'Pilares',
      'about.photo': 'Retrato de Igor Carlos Dias',
      'proj.all': 'Ver todos os projetos',
      'proj.less': 'Mostrar menos projetos',
      'proj.more.title': 'Mais código no GitHub',
      'proj.more.desc': 'Veja os outros repositórios públicos no meu perfil.',
      'proj.more.cta': 'Abrir perfil',
      'form.step': 'Passo',
      'form.name': 'Qual é o seu nome?',
      'form.subject': 'Sobre o que quer falar?',
      'form.message': 'Escreva sua mensagem',
      'form.next': 'Continuar',
      'form.back': 'Voltar',
      'form.open': 'Abrir no e-mail',
      'form.hint': 'Nada é enviado por aqui. O último passo abre o seu aplicativo de e‑mail com a mensagem pronta.',
      'form.required': 'Preencha este campo para continuar.',
      'theme.toLight': 'Alternar para modo claro',
      'theme.toDark': 'Alternar para modo escuro',
      'lang.switch': 'Traduzir portfólio para inglês'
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
      'rail.location': 'São Paulo, Brazil',
      'rail.available': 'Available for opportunities',
      'lang.pt': 'Portuguese',
      'lang.en': 'English',
      'lang.pt.level': 'Native / Fluent',
      'lang.en.level': 'Intermediate • Technical reading & documentation',
      'hero.resume': 'Download Resume (PDF)',
      'hero.copyEmail': 'Copy email',
      'about.body': 'Hello! My name is <strong>Igor Carlos Dias</strong>, I am an Information Technology professional with <strong>5+ years of experience</strong> in the field, working across <strong>databases, systems integration, software development, infrastructure, and networks</strong>.',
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
      'proj.subtitle': 'Real-world applications built to solve concrete problems. Where a live demo is available, you can try it right away.',
      'proj.visit': 'Visit project',
      'proj.download': 'Download',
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
      'skills.subtitle': 'Technologies, databases, industrial tools, and practices applied in production.',
      'skills.g1.title': 'Programming & Data',
      'skills.g1.desc': 'Back-end development, relational/NoSQL modeling, REST APIs, and AI integration.',
      'skills.g2.title': 'Automation & Industry',
      'skills.g2.desc': 'Shop-floor process orchestration, ERP-MES messaging, and containerization.',
      'skills.g3.desc': 'Responsive web interfaces, real-time dashboards, and georeferenced maps.',
      'skills.g4.title': 'Infrastructure & Methods',
      'skills.g4.desc': 'Observability, corporate networking, cloud databases, and SLA-driven agile delivery.',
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
      'edu.p1': '<strong>Investigative rigor:</strong> strong ability to pinpoint root causes of complex issues in infrastructure and code.',
      'edu.p2': '<strong>Mission-critical resilience:</strong> hands-on experience with 24/7 systems operating on production lines.',
      'edu.p3': '<strong>Continuous learning:</strong> constant focus on emerging technologies and architecture patterns.',
      'contact.title': 'Let\'s talk?',
      'contact.desc': 'Open to opportunities as a Systems Analyst and Back-End Developer. Feel free to reach out through any of the channels below.',
      'footer.topAria': 'Back to top of page',
      'toast.copied': 'Email copied to clipboard!',
      'menu.title': 'Navigation',
      'menu.open': 'Open menu',
      'menu.close': 'Close menu',
      'footer.social': 'Social',
      'hero.role': 'MES Systems Analyst and Back-End Developer',
      'hero.talk': 'Get in touch',
      'hero.rot': 'I work with',
      'hero.rot.1': 'SQL Server',
      'hero.rot.2': 'MES and ERP integration',
      'hero.rot.3': 'Python and REST APIs',
      'hero.rot.4': 'Node-RED and automation',
      'about.tabs': 'About me',
      'about.summary': 'Summary',
      'about.pillars': 'Pillars',
      'about.photo': 'Portrait of Igor Carlos Dias',
      'proj.all': 'View all projects',
      'proj.less': 'Show fewer projects',
      'proj.more.title': 'More code on GitHub',
      'proj.more.desc': 'See the other public repositories on my profile.',
      'proj.more.cta': 'Open profile',
      'form.step': 'Step',
      'form.name': 'What is your name?',
      'form.subject': 'What is it about?',
      'form.message': 'Write your message',
      'form.next': 'Continue',
      'form.back': 'Back',
      'form.open': 'Open in email',
      'form.hint': 'Nothing is sent from this page. The last step opens your email app with the message ready.',
      'form.required': 'Fill in this field to continue.',
      'theme.toLight': 'Switch to light mode',
      'theme.toDark': 'Switch to dark mode',
      'lang.switch': 'Traduzir portfólio para português'
    }
  };

  let lang = root.getAttribute('data-lang') === 'en' ? 'en' : 'pt';
  const t = (key) => I18N[lang][key];

  // Componentes com texto dinâmico se registram aqui para a troca de idioma
  const onLanguage = [];

  // ==========================================================================
  // 2. FUNDO ANIMADO (WEBGL)
  // Um feixe de fios finos que ondula devagar, como dados em fluxo. Os fios
  // perdem força atrás do nome e no rodapé da tela para o texto ficar legível.
  // As cores vêm das variáveis --fx-* do CSS, então seguem o tema.
  // ==========================================================================
  const initBackground = () => {
    const canvas = $('fxCanvas');
    const gl = canvas && canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return null;

    const vertex = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';
    const fragment = `
      precision highp float;
      uniform vec2 res;
      uniform float time, scale;
      uniform vec3 bg, edge, core, deep;

      const float LINES = 30.0;

      void main() {
        vec2 uv = gl_FragCoord.xy / res;
        // Em telas estreitas a onda é comprimida para a curva inteira caber
        float span = max(res.x / res.y, 1.05);
        float x = uv.x * span;
        float toPx = span * res.y / res.x;

        float twist = 0.62 * sin(x * 1.15 - time * 0.11 + 0.8);
        float twistSlope = 0.713 * cos(x * 1.15 - time * 0.11 + 0.8);

        float line = 0.0;
        float glow = 0.0;
        for (float i = 0.0; i < LINES; i++) {
          float f = i / (LINES - 1.0);
          float a = x * 1.5 + time * 0.16 + f * 1.1;
          float b = x * 3.4 + time * 0.25 + f * 4.0;
          float y = 0.5 + 0.26 * sin(a) + 0.05 * sin(b) + (f - 0.5) * twist;
          float slope = (0.39 * cos(a) + 0.17 * cos(b) + (f - 0.5) * twistSlope) * toPx;
          float d = abs(uv.y - y) * res.y / (scale * sqrt(1.0 + slope * slope));
          line = max(line, (1.0 - smoothstep(0.3, 1.4, d)) * (0.35 + 0.65 * f));
          glow += 0.02 * exp(-d * 0.03);
        }

        vec2 center = (uv - vec2(0.5, 0.52)) / vec2(0.46, 0.30);
        float mask = mix(0.3, 1.0, smoothstep(0.25, 1.15, length(center)));
        mask *= mix(0.45, 1.0, smoothstep(0.04, 0.2, uv.y));

        vec3 col = mix(bg, deep, min(glow, 1.0) * mask);
        col = mix(col, mix(core, edge, line), line * mask);
        gl_FragColor = vec4(col, 1.0);
      }`;

    const compile = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name) => gl.getUniformLocation(program, name);
    const uRes = uniform('res');
    const uTime = uniform('time');
    const uScale = uniform('scale');

    let clock = 20;
    const draw = () => {
      gl.uniform1f(uTime, clock);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const syncColors = () => {
      const css = getComputedStyle(root);
      ['bg', 'edge', 'core', 'deep'].forEach((name) => {
        const [r, g, b] = css.getPropertyValue(`--fx-${name}`).trim().split(/\s+/).map((c) => c / 255);
        gl.uniform3f(uniform(name), r, g, b);
      });
      draw();
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.round(canvas.clientWidth * ratio);
      const height = Math.round(canvas.clientHeight * ratio);
      if (canvas.width === width && canvas.height === height) return;
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uScale, ratio);
      draw();
    };

    resize();
    syncColors();
    canvas.classList.add('is-ready');
    window.addEventListener('resize', resize, { passive: true });

    let lost = false;
    canvas.addEventListener('webglcontextlost', () => {
      lost = true;
      canvas.classList.remove('is-ready');
    });

    if (!reducedMotion) {
      // 30 quadros por segundo bastam para um movimento tão lento
      let last = 0;
      const loop = (now) => {
        if (lost) return;
        requestAnimationFrame(loop);
        const delta = now - last;
        if (delta < 32) return;
        last = now;
        clock += Math.min(delta, 100) / 1000;
        draw();
      };
      requestAnimationFrame(loop);
    }

    return syncColors;
  };

  const syncBackgroundColors = initBackground();

  // ==========================================================================
  // 3. TEMA E IDIOMA
  // ==========================================================================
  const themeBtn = $('themeToggleBtn');

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    $('themeColorMeta').setAttribute('content', theme === 'light' ? '#cfd4dc' : '#000000');
    $('themeToggleIcon').className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    themeBtn.setAttribute('aria-label', theme === 'dark' ? t('theme.toLight') : t('theme.toDark'));
    if (syncBackgroundColors) syncBackgroundColors();
  };

  const applyLanguage = (next) => {
    lang = next;
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang === 'en' ? 'en' : 'pt-BR');
    document.title = t('doc.title');

    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => { el.alt = t(el.dataset.i18nAlt); });

    $('langSlideBtn').setAttribute('aria-checked', String(lang === 'en'));
    applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
    onLanguage.forEach((update) => update());
  };

  $('langSlideBtn').addEventListener('click', () => {
    applyLanguage(lang === 'pt' ? 'en' : 'pt');
    store('portfolio-lang', lang);
  });

  themeBtn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
    store('portfolio-theme', next);
  });

  // ==========================================================================
  // 4. MENU LATERAL
  // ==========================================================================
  const menu = $('menu');
  const menuLinks = menu.querySelectorAll('.drawer-nav a');

  $('menuBtn').addEventListener('click', () => {
    const probe = window.innerHeight * 0.4;
    let current = 'home';
    menuLinks.forEach((link) => {
      if ($(link.dataset.section).getBoundingClientRect().top <= probe) current = link.dataset.section;
    });
    menuLinks.forEach((link) => {
      if (link.dataset.section === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    menu.showModal();
  });

  $('menuClose').addEventListener('click', () => menu.close());
  menu.addEventListener('click', (e) => {
    // Clique no fundo (fora do painel) ou em um link fecha o menu
    if (e.target === menu || e.target.closest('a')) menu.close();
  });

  // ==========================================================================
  // 5. FRASE ROTATIVA DO TOPO
  // ==========================================================================
  const rotator = $('heroRotator');
  let phrase = 1;
  onLanguage.push(() => { rotator.textContent = t(`hero.rot.${phrase}`); });

  if (!reducedMotion) {
    setInterval(() => {
      if (document.hidden) return;
      rotator.classList.add('is-leaving');
      setTimeout(() => {
        phrase = (phrase % 4) + 1;
        rotator.textContent = t(`hero.rot.${phrase}`);
        rotator.classList.remove('is-leaving');
      }, 240);
    }, 2800);
  }

  // ==========================================================================
  // 6. ABAS DA SEÇÃO SOBRE
  // ==========================================================================
  const tabs = Array.from(document.querySelectorAll('.about-tabs [role="tab"]'));

  const selectTab = (tab, focus = false) => {
    tabs.forEach((item) => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      $(item.getAttribute('aria-controls')).classList.toggle('is-active', active);
    });
    if (focus) tab.focus();
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      const target = {
        ArrowRight: (i + 1) % tabs.length,
        ArrowLeft: (i - 1 + tabs.length) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      }[e.key];
      if (target === undefined) return;
      e.preventDefault();
      selectTab(tabs[target], true);
    });
  });

  // Links antigos para #formacao continuam abrindo o conteúdo certo
  const openTabFromHash = () => {
    const tab = tabs.find((item) => `#${item.getAttribute('aria-controls')}` === location.hash);
    if (!tab) return;
    selectTab(tab);
    $('sobre').scrollIntoView();
  };
  window.addEventListener('hashchange', openTabFromHash);
  openTabFromHash();

  // ==========================================================================
  // 7. PROJETOS: MOSTRAR TODOS
  // ==========================================================================
  const projects = $('projectsGrid');
  const projectsBtn = $('projectsToggle');
  projects.classList.add('is-collapsed');
  projectsBtn.hidden = false;

  projectsBtn.addEventListener('click', () => {
    const collapsed = projects.classList.toggle('is-collapsed');
    const key = collapsed ? 'proj.all' : 'proj.less';
    projectsBtn.setAttribute('aria-expanded', String(!collapsed));
    projectsBtn.firstElementChild.dataset.i18n = key;
    projectsBtn.firstElementChild.textContent = t(key);
    if (collapsed) projectsBtn.scrollIntoView({ block: 'center' });
  });

  // ==========================================================================
  // 8. ROLAGEM: SAÍDA DO TOPO, FUNDO DISCRETO E PROGRESSO DA LINHA DO TEMPO
  // ==========================================================================
  const timeline = $('timeline');
  const heroCenter = document.querySelector('.hero-center');
  let ticking = false;

  const onScroll = () => {
    ticking = false;
    const view = window.innerHeight;
    const past = Math.min(1, window.scrollY / (view * 0.8));
    heroCenter.style.setProperty('--leave', past.toFixed(3));
    root.style.setProperty('--fx-opacity', (1 - past * 0.66).toFixed(3));

    const box = timeline.getBoundingClientRect();
    const progress = (view * 0.6 - box.top) / box.height;
    timeline.style.setProperty('--progress', Math.max(0, Math.min(1, progress)).toFixed(3));
  };

  const requestScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(onScroll);
  };
  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', requestScroll, { passive: true });
  onScroll();

  // ==========================================================================
  // 9. ROLAGEM SUAVE
  // A roda do mouse desliza até o destino em vez de saltar, e os links
  // internos percorrem a página com aceleração e freio.
  // Toque, teclado e barra de rolagem seguem o comportamento do navegador.
  // ==========================================================================
  const initSmoothScroll = () => {
    let frame = 0;
    let gliding = false;
    let position = 0;
    let target = 0;

    const moveTo = (y) => window.scrollTo({ top: y, behavior: 'instant' });
    const limit = (y) => Math.max(0, Math.min(y, root.scrollHeight - window.innerHeight));

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      gliding = false;
    };

    const glide = () => {
      let last = performance.now();
      const tick = (now) => {
        const seconds = Math.min(Math.max(now - last, 0), 64) / 1000;
        last = now;
        position += (target - position) * (1 - Math.exp(-7.5 * seconds));
        if (Math.abs(target - position) < 0.5) {
          moveTo(target);
          stop();
          return;
        }
        moveTo(position);
        frame = requestAnimationFrame(tick);
      };
      gliding = true;
      frame = requestAnimationFrame(tick);
    };

    const travelTo = (destination) => {
      stop();
      const from = window.scrollY;
      const distance = limit(destination) - from;
      const duration = Math.max(700, Math.min(1500, Math.abs(distance) * 0.45));
      const start = performance.now();
      const tick = (now) => {
        const p = Math.max(0, Math.min(1, (now - start) / duration));
        const eased = p < 0.5 ? 4 * p ** 3 : 1 - ((-2 * p + 2) ** 3) / 2;
        moveTo(from + distance * eased);
        if (p < 1) frame = requestAnimationFrame(tick);
        else stop();
      };
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener('wheel', (e) => {
      if (e.ctrlKey || e.shiftKey || menu.open || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const box = e.target.closest('textarea');
      if (box && box.scrollHeight > box.clientHeight) return;

      e.preventDefault();
      if (!gliding) {
        stop();
        position = target = window.scrollY;
      }
      const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1;
      target = limit(target + e.deltaY * unit);
      if (!gliding) glide();
    }, { passive: false });

    ['pointerdown', 'touchstart', 'keydown'].forEach((type) => {
      window.addEventListener(type, stop, { passive: true });
    });

    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]:not(.skip-link)');
      if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const section = $(link.hash.slice(1));
      if (!section) return;

      e.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
      const offset = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      travelTo(section.getBoundingClientRect().top + window.scrollY - offset);
    });
  };

  if (!reducedMotion) initSmoothScroll();

  // ==========================================================================
  // 10. CONTATO: CÓPIA DO E-MAIL E FORMULÁRIO EM PASSOS
  // ==========================================================================
  const toast = $('toast');
  let toastTimer = null;

  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
  };

  $('copyEmailBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      showToast(t('toast.copied'));
    } catch (e) {
      showToast(EMAIL);
    }
  });

  const form = $('contactForm');
  const fields = Array.from(form.querySelectorAll('.stepper-field'));
  const inputs = fields.map((field) => field.querySelector('input, textarea'));
  const errorEl = $('stepError');
  let step = 0;

  const setError = (hasError) => {
    errorEl.textContent = hasError ? t('form.required') : '';
    if (hasError) inputs[step].setAttribute('aria-invalid', 'true');
    else inputs[step].removeAttribute('aria-invalid');
  };

  const renderStep = () => {
    fields.forEach((field, i) => { field.hidden = i !== step; });
    $('stepCount').textContent = `${t('form.step')} ${step + 1} / ${fields.length}`;
    $('stepNext').textContent = step === fields.length - 1 ? t('form.open') : t('form.next');
    $('stepBack').hidden = step === 0;
    setError(false);
  };
  onLanguage.push(renderStep);

  form.hidden = false;
  inputs.forEach((input) => input.addEventListener('input', () => setError(false)));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!inputs[step].value.trim()) {
      setError(true);
      inputs[step].focus();
      return;
    }
    if (step < fields.length - 1) {
      step += 1;
      renderStep();
      inputs[step].focus();
      return;
    }
    const [name, subject, message] = inputs.map((input) => input.value.trim());
    const body = `${message}\n\n${name}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  $('stepBack').addEventListener('click', () => {
    step -= 1;
    renderStep();
    inputs[step].focus();
  });

  // ==========================================================================
  // 11. RELÓGIO DE SÃO PAULO E ANO ATUAL
  // ==========================================================================
  const clockEl = $('liveClock');
  const clockFormat = new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', hour12: false
  });
  const updateClock = () => {
    const now = new Date();
    clockEl.textContent = clockFormat.format(now);
    clockEl.setAttribute('datetime', now.toISOString());
  };
  updateClock();
  setInterval(updateClock, 10000);
  $('currentYear').textContent = new Date().getFullYear();

  applyLanguage(lang);
});
