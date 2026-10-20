/**
 * Portfólio Profissional - Igor Carlos Dias
 * JavaScript Vanilla Puro (ES6+) - Zero Dependências
 * Funcionalidades: Terminal interativo, filtros de projetos, menu mobile,
 * cópia para área de transferência, scroll spy e ambient glow.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ==========================================================================
  // 0. GERENCIADOR DE TEMAS (DARK / LIGHT DUAL THEME)
  // ==========================================================================
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');

  const getPreferredTheme = () => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  };

  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    if (themeIcon) {
      if (theme === 'light') {
        themeIcon.className = 'fa-solid fa-moon';
        if (themeToggleBtn) {
          themeToggleBtn.setAttribute('title', 'Mudar para tema escuro');
          themeToggleBtn.setAttribute('aria-label', 'Mudar para tema escuro');
        }
      } else {
        themeIcon.className = 'fa-solid fa-sun';
        if (themeToggleBtn) {
          themeToggleBtn.setAttribute('title', 'Mudar para tema claro');
          themeToggleBtn.setAttribute('aria-label', 'Mudar para tema claro');
        }
      }
    }
  };

  // Inicializa tema no carregamento
  applyTheme(getPreferredTheme());

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
    });
  }

  // Ouve alterações de tema do SO caso não haja preferência manual persistida
  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      applyTheme(e.matches ? 'light' : 'dark');
    }
  });

  // ==========================================================================
  // 1. ANO ATUAL DINÂMICO
  // ==========================================================================
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ==========================================================================
  // 2. NAVBAR SCROLL & SCROLL SPY
  // ==========================================================================
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('header.hero, section[id]');

  const handleNavbarScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  const updateActiveNavLink = () => {
    let currentId = 'home';
    const scrollPosition = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentId = section.getAttribute('id') || 'home';
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', () => {
    handleNavbarScroll();
    updateActiveNavLink();
  }, { passive: true });

  handleNavbarScroll();
  updateActiveNavLink();

  // ==========================================================================
  // 3. MENU MOBILE DRAWER
  // ==========================================================================
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const drawerClose = document.getElementById('drawerClose');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  const openDrawer = () => {
    if (!mobileDrawer || !drawerOverlay || !hamburgerBtn) return;
    mobileDrawer.classList.add('open');
    drawerOverlay.classList.add('visible');
    hamburgerBtn.classList.add('is-active');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    if (!mobileDrawer || !drawerOverlay || !hamburgerBtn) return;
    mobileDrawer.classList.remove('open');
    drawerOverlay.classList.remove('visible');
    hamburgerBtn.classList.remove('is-active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer && mobileDrawer.classList.contains('open');
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('open')) {
      closeDrawer();
    }
  });

  // ==========================================================================
  // 4. TERMINAL INTERATIVO DO HERO
  // ==========================================================================
  const terminalInput = document.getElementById('terminalInput');
  const terminalOutput = document.getElementById('terminalOutput');
  const termChips = document.querySelectorAll('.term-chip');

  const commands = {
    help: () => `
      <div class="term-resp">
        <strong>Comandos disponíveis:</strong><br>
        &bull; <span style="color:var(--cyan)">whoami</span>: Identidade e perfil técnico.<br>
        &bull; <span style="color:var(--cyan)">bio</span>: Trajetória interdisciplinar (Biologia &bull; TI &bull; MES).<br>
        &bull; <span style="color:var(--cyan)">stack</span>: Tecnologias e ferramentas principais.<br>
        &bull; <span style="color:var(--cyan)">tailscale</span>: Detalhes sobre Mesh VPN e infraestrutura segura.<br>
        &bull; <span style="color:var(--cyan)">status</span>: Situação profissional e foco de atuação.<br>
        &bull; <span style="color:var(--cyan)">projetos</span>: Lista dos principais projetos desenvolvidos.<br>
        &bull; <span style="color:var(--cyan)">contato</span>: Canais diretos e redes sociais.<br>
        &bull; <span style="color:var(--cyan)">clear</span>: Limpa o histórico do terminal.
      </div>
    `,
    whoami: () => `
      <div class="term-resp term-text-highlight">
        &rarr; Igor Carlos Dias &bull; Analista de Sistemas MES &amp; Desenvolvedor Back-End (Python &bull; SQL Server &bull; Docker).
      </div>
    `,
    bio: () => `
      <div class="term-resp">
        Formado em <strong>Ciências Biológicas</strong> com pós em <strong>Fauna e Flora</strong> e graduado em <strong>ADS</strong>.<br>
        Uniu a observação empírica e rigor do método científico à engenharia de software e infraestrutura de missão crítica (GTR, Dell, HP).
      </div>
    `,
    stack: () => `
      <div class="term-resp term-code">
        Back-End: [Python, FastAPI, SQL Server, MongoDB, Node.js]<br>
        Indústria &amp; DevOps: [Sistemas MES, Node-RED, PowerShell, Docker, Tailscale, IIS]<br>
        Front-End: [React, JavaScript ES6+, Vite, Leaflet]
      </div>
    `,
    tailscale: () => `
      <div class="term-resp">
        <i class="fa-solid fa-network-wired" style="color:var(--cyan)"></i> <strong>Tailscale &bull; WireGuard Mesh VPN:</strong><br>
        Gerenciamento e orquestração de malhas privadas ponto a ponto (peer-to-peer) seguras, interconectando servidores industriais, bancos de dados, nós de desenvolvimento e automação sem expor portas públicas para a internet.
      </div>
    `,
    status: () => `
      <div class="term-resp term-ok">
        <i class="fa-solid fa-circle-check"></i> Analista de Sistemas MES na GTR Consultoria. Disponível para conexões profissionais e novos desafios em Back-End!
      </div>
    `,
    projetos: () => `
      <div class="term-resp">
        1. <strong>NuFinance:</strong> Gestão orçamentária (60/30/10), parser Nubank CSV, SQLite &amp; IA Gemini.<br>
        2. <strong>BioAtlas (iNaturalist):</strong> Ciência cidadã e mapa de biodiversidade via FastAPI &amp; Leaflet.<br>
        3. <strong>Rastreador da ISS:</strong> Telemetria orbital em tempo real com React &amp; Leaflet.<br>
        4. <strong>Game Launcher:</strong> Catálogo de games com integração SteamGridDB API.<br>
        5. <strong>eBirdNotification:</strong> Alertas ornitológicos via Telegram Bot + eBird API.<br>
        6. <strong>Corpo e Vida:</strong> Portal responsivo de academia em Sass e JS.<br>
        <span style="color:var(--cyan); font-size:0.75rem;">&rarr; Role até a seção #projetos para testar as demos online!</span>
      </div>
    `,
    contato: () => `
      <div class="term-resp">
        E-mail: <a href="mailto:igor.carlos96@hotmail.com" style="color:var(--cyan)">igor.carlos96@hotmail.com</a><br>
        LinkedIn: <a href="https://www.linkedin.com/in/igordias96/" target="_blank" style="color:var(--cyan)">linkedin.com/in/igordias96</a><br>
        GitHub: <a href="https://github.com/IgorCarlosDias" target="_blank" style="color:var(--cyan)">github.com/IgorCarlosDias</a>
      </div>
    `,
    clear: () => null
  };

  const executeCommand = (cmdText) => {
    if (!terminalOutput) return;

    const trimmed = cmdText.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === 'clear' || trimmed === 'cls') {
      terminalOutput.innerHTML = `
        <div class="term-line">
          <span class="term-prompt">$</span> <span class="term-cmd">terminal --cleared</span>
        </div>
        <div class="term-resp" style="color:var(--text-faint)">
          Histórico limpo. Digite <strong>help</strong> para listar comandos ou use os botões rápidos abaixo.
        </div>
        <div class="term-line interactive-prompt-line">
          <span class="term-prompt">$</span>
          <input type="text" id="terminalInput" class="term-input" placeholder="digite um comando..." autocomplete="off" spellcheck="false" aria-label="Terminal interativo" />
          <span class="term-cursor"></span>
        </div>
      `;
      // Re-attach input listener to new element
      const newInput = document.getElementById('terminalInput');
      if (newInput) {
        bindTerminalInput(newInput);
        newInput.focus();
      }
      return;
    }

    // Append executed command line before prompt
    const promptLine = terminalOutput.querySelector('.interactive-prompt-line');
    const cmdLine = document.createElement('div');
    cmdLine.className = 'term-line';
    cmdLine.innerHTML = `<span class="term-prompt">$</span> <span class="term-cmd">${escapeHtml(trimmed)}</span>`;

    let responseHtml = '';
    if (commands[trimmed]) {
      responseHtml = commands[trimmed]();
    } else {
      responseHtml = `
        <div class="term-resp" style="color:#ef4444">
          Comando não reconhecido: "<strong>${escapeHtml(trimmed)}</strong>". Digite <span style="color:var(--cyan)">help</span> para ver os comandos disponíveis.
        </div>
      `;
    }

    const respWrapper = document.createElement('div');
    respWrapper.innerHTML = responseHtml;

    if (promptLine) {
      terminalOutput.insertBefore(cmdLine, promptLine);
      terminalOutput.insertBefore(respWrapper, promptLine);
    } else {
      terminalOutput.appendChild(cmdLine);
      terminalOutput.appendChild(respWrapper);
    }

    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  };

  const bindTerminalInput = (inputEl) => {
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const val = inputEl.value;
        inputEl.value = '';
        executeCommand(val);
      }
    });
  };

  if (terminalInput) {
    bindTerminalInput(terminalInput);
  }

  termChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      if (cmd) {
        executeCommand(cmd);
      }
    });
  });

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // ==========================================================================
  // 5. FILTRO DE PROJETOS POR CATEGORIA
  // ==========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const projectsGrid = document.getElementById('projectsGrid');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'all';

      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      if (projectsGrid) {
        if (filter !== 'all') {
          projectsGrid.classList.add('is-filtered');
        } else {
          projectsGrid.classList.remove('is-filtered');
        }
      }

      projectCards.forEach((card) => {
        const categories = card.getAttribute('data-category') || '';
        const match = filter === 'all' || categories.split(' ').includes(filter);

        if (match) {
          card.classList.remove('is-hidden');
          card.style.opacity = '0';
          card.style.transform = 'scale(0.96)';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  // ==========================================================================
  // 6. CÓPIA RÁPIDA DE E-MAIL COM FEEDBACK VISUAL (TOAST)
  // ==========================================================================
  const emailToCopy = 'igor.carlos96@hotmail.com';
  const heroCopyBtn = document.getElementById('heroCopyEmailBtn');
  const footerCopyBtn = document.getElementById('footerCopyEmailBtn');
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
        // Fallback para navegadores legados / contextos não seguros
        const tempTextArea = document.createElement('textarea');
        tempTextArea.value = emailToCopy;
        tempTextArea.style.position = 'fixed';
        tempTextArea.style.left = '-9999px';
        document.body.appendChild(tempTextArea);
        tempTextArea.select();
        document.execCommand('copy');
        document.body.removeChild(tempTextArea);
      }
      showToast('E-mail copiado para a área de transferência!');
    } catch (err) {
      console.error('Falha ao copiar:', err);
      showToast('E-mail: ' + emailToCopy);
    }
  };

  if (heroCopyBtn) heroCopyBtn.addEventListener('click', copyEmailToClipboard);
  if (footerCopyBtn) footerCopyBtn.addEventListener('click', copyEmailToClipboard);

  // ==========================================================================
  // 7. BOTÃO VOLTAR AO TOPO
  // ==========================================================================
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ==========================================================================
  // 8. AMBIENT GLOW MOUSE FOLLOWER (DESKTOP)
  // ==========================================================================
  const ambientGlow = document.getElementById('ambientGlow');
  if (ambientGlow && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }, { passive: true });

    const animateGlow = () => {
      currentX += (mouseX - currentX) * 0.08;
      currentY += (mouseY - currentY) * 0.08;
      ambientGlow.style.transform = `translate(${currentX}px, ${currentY}px)`;
      requestAnimationFrame(animateGlow);
    };
    requestAnimationFrame(animateGlow);
  } else if (ambientGlow) {
    ambientGlow.style.display = 'none';
  }

  // ==========================================================================
  // 9. SMOOTH SCROLL PARA TODOS OS LINKS COM ÂNCORA
  // ==========================================================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || !targetId) return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

});
