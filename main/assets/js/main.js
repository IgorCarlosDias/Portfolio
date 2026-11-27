/**
 * Portfólio Profissional - Igor Carlos Dias
 * JavaScript Vanilla ES6+ (Zero Dependências)
 * Fusão Magic Portfolio (Once UI) + Keystone Crossing (MIT, Copyright (c) 2026 Kedhareswer Naidu):
 * - Estágio cinematográfico fixo com rastro suavizado em rAF (ponte em arco -> cidade -> vitrine)
 * - Alternância de tema Dark/Light persistente
 * - Relógio em tempo real no fuso America/Sao_Paulo
 * - Scroll Spy sincronizado entre header pill, atos da travessia e Table of Contents
 * - Scroll Reveal suave com foco por blur e cópia de e-mail com toast
 * - Carrossel animado de projetos (loop infinito, autoplay, swipe, dots e salto direto)
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersReducedMotion = reducedMotionQuery.matches;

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
  // 2. THEME SWITCHER (DARK / LIGHT)
  // ==========================================================================
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeToggleIcon = document.getElementById('themeToggleIcon');
  const themeColorMeta = document.getElementById('themeColorMeta');

  const applyTheme = (theme) => {
    const resolved = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', resolved);

    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', resolved === 'light' ? '#fafafa' : '#08090a');
    }
    if (themeToggleIcon) {
      themeToggleIcon.className = resolved === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
    if (themeToggleBtn) {
      const nextLabel = resolved === 'dark' ? 'Alternar para modo claro' : 'Alternar para modo escuro';
      themeToggleBtn.setAttribute('aria-label', nextLabel);
      themeToggleBtn.setAttribute('title', nextLabel);
    }
  };

  applyTheme(document.documentElement.getAttribute('data-theme') || 'dark');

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
  // 3. STONE BRIDGE CAMERA STAGE (Keystone Crossing Choreography)
  // ==========================================================================
  const initStoneBridgeStage = () => {
    const track = document.getElementById('travessia');
    const pin = document.getElementById('kxPin');
    if (!track || !pin) return;

    const el = {
      s1: pin.querySelector('.kx-s1'),
      bg: pin.querySelector('.kx-bg'),
      wash: pin.querySelector('.kx-wash'),
      title: pin.querySelector('.kx-title'),
      hero: pin.querySelector('.kx-hero'),
      arch: pin.querySelector('.kx-arch'),
      s2: pin.querySelector('.kx-s2'),
      scrim: pin.querySelector('.kx-scrim'),
      town: pin.querySelector('.kx-town'),
      cards: pin.querySelector('.kx-cards'),
      rowScroll: pin.querySelector('.kx-row-scroll'),
      hint: pin.querySelector('.kx-hint'),
      exitFade: pin.querySelector('.kx-exit-fade')
    };

    const stopButtons = Array.from(pin.querySelectorAll('.kx-stop-btn[data-act]'));
    const cardsRow = document.getElementById('kxCardsRow');
    const prevArrow = document.getElementById('kxPrev');
    const nextArrow = document.getElementById('kxNext');

    const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
    const seg = (p, a, b) => clamp((p - a) / (b - a));
    const smooth = (t) => t * t * (3 - 2 * t);
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const mix = (a, b, t) => a + (b - a) * t;
    const blurStr = (b) => (b > 0.05 ? `blur(${b.toFixed(2)}px)` : 'none');

    const STOPS = { intro: 0, bridge: 0.27, town: 0.55, work: 0.84 };

    const archScaleFor = (w, h) => {
      const k = Math.max(w / 1536, h / 1024);
      return Math.max(1.85, (1.31 * w) / (745 * k));
    };

    const frame = (p, archScale, reduced) => {
      const out1 = smooth(seg(p, 0.075, 0.135));
      const creep = smooth(seg(p, 0.03, 0.145));
      const push = easeInOut(seg(p, 0.14, 0.2));
      const drift = smooth(seg(p, 0.21, 0.36));
      const through = easeOut(seg(p, 0.352, 0.392));
      const archIn = easeOut(seg(p, 0.15, 0.205));
      const archOut = seg(p, 0.344, 0.36);
      const townIn = easeOut(seg(p, 0.352, 0.392));
      const copyIn = easeOut(seg(p, 0.435, 0.49));
      const copyOut = seg(p, 0.61, 0.665);
      const cardsIn = easeOut(seg(p, 0.745, 0.805));
      const cardsOut = seg(p, 0.94, 0.985);
      const z = reduced ? 0 : 1;
      const s1 = 1.05 + z * (0.05 * creep + (archScale - 1.1) * push + archScale * 0.22 * drift + archScale * 1.4 * through);

      return {
        titleO: 1 - out1,
        titleB: z * 14 * out1,
        titleY: z * -60 * out1,
        heroO: 1 - smooth(seg(p, 0.07, 0.125)),
        heroB: z * 10 * seg(p, 0.07, 0.125),
        heroY: z * 26 * seg(p, 0.07, 0.125),
        s1Scale: s1,
        s1Y: 3.6 * (1 - push) + z * (-7 * drift - 4 * through),
        bgBlur: z * mix(0, 13, smooth(seg(p, 0.14, 0.2))),
        wash: 0.72 * smooth(seg(p, 0.15, 0.2)),
        s1O: 1 - smooth(seg(p, 0.354, 0.378)),
        archO: archIn * (1 - archOut),
        archB: z * (12 * (1 - archIn) + 10 * archOut),
        archY: z * (24 * (1 - archIn) - 30 * archOut),
        s2O: townIn,
        s2B: z * 16 * (1 - townIn),
        s2Scale: 1 + z * (0.12 * (1 - townIn) + 0.03 * (1 - smooth(seg(p, 0.4, 1)))),
        scrim: copyIn * (1 - copyOut),
        townO: copyIn * (1 - copyOut),
        townB: z * (10 * (1 - copyIn) + 10 * copyOut),
        townY: z * (18 * (1 - copyIn) - 16 * copyOut),
        cardsO: cardsIn * (1 - cardsOut),
        cardsB: z * (16 * (1 - cardsIn) + 16 * cardsOut),
        cardsX: z * (26 * (1 - cardsIn) - 24 * smooth(seg(p, 0.855, 0.965))),
        exitO: smooth(seg(p, 0.935, 1.0)),
        section: p < 0.17 ? 0 : p < 0.39 ? 1 : p < 0.7 ? 2 : 3
      };
    };

    let shownSection = -1;
    let cur = -1;
    let raf = 0;

    const getTarget = () => {
      const r = track.getBoundingClientRect();
      const run = r.height - pin.clientHeight;
      return run > 0 ? clamp(-r.top / run) : 0;
    };

    const paint = (p) => {
      const f = frame(p, archScaleFor(pin.clientWidth, pin.clientHeight), reducedMotionQuery.matches);

      if (el.s1) {
        el.s1.style.transform = `translate3d(0,${f.s1Y.toFixed(3)}%,0) scale(${f.s1Scale.toFixed(4)})`;
        el.s1.style.opacity = f.s1O.toFixed(3);
        el.s1.style.visibility = f.s1O < 0.002 ? 'hidden' : '';
      }
      if (el.bg) el.bg.style.filter = blurStr(f.bgBlur);
      if (el.wash) el.wash.style.opacity = f.wash.toFixed(3);

      if (el.title) {
        el.title.style.opacity = f.titleO.toFixed(3);
        el.title.style.filter = blurStr(f.titleB);
        el.title.style.transform = `translate3d(0,${f.titleY.toFixed(1)}px,0)`;
      }
      if (el.hero) {
        el.hero.style.opacity = f.heroO.toFixed(3);
        el.hero.style.filter = blurStr(f.heroB);
        el.hero.style.transform = `translate3d(-50%,${f.heroY.toFixed(1)}px,0)`;
        el.hero.style.visibility = f.heroO < 0.01 ? 'hidden' : '';
      }
      if (el.hint) {
        el.hint.style.opacity = (1 - seg(p, 0, 0.04)).toFixed(3);
      }
      if (el.arch) {
        el.arch.style.opacity = f.archO.toFixed(3);
        el.arch.style.filter = blurStr(f.archB);
        el.arch.style.transform = `translate3d(-50%,${f.archY.toFixed(1)}px,0)`;
        el.arch.style.visibility = f.archO < 0.01 ? 'hidden' : 'visible';
      }
      if (el.s2) {
        el.s2.style.opacity = f.s2O.toFixed(3);
        el.s2.style.filter = blurStr(f.s2B);
        el.s2.style.transform = `scale(${f.s2Scale.toFixed(4)})`;
        el.s2.style.visibility = f.s2O < 0.002 ? 'hidden' : 'visible';
      }
      if (el.scrim) el.scrim.style.opacity = f.scrim.toFixed(3);
      if (el.town) {
        el.town.style.opacity = f.townO.toFixed(3);
        el.town.style.filter = blurStr(f.townB);
        el.town.style.transform = `translate3d(-50%,${f.townY.toFixed(1)}px,0)`;
        el.town.style.visibility = f.townO < 0.01 ? 'hidden' : 'visible';
      }
      if (el.cards) {
        el.cards.style.opacity = f.cardsO.toFixed(3);
        el.cards.style.filter = blurStr(f.cardsB);
        el.cards.style.visibility = f.cardsO < 0.01 ? 'hidden' : 'visible';
      }
      if (el.rowScroll) {
        el.rowScroll.style.transform = `translate3d(${f.cardsX.toFixed(2)}vw,0,0)`;
      }
      if (el.exitFade) {
        el.exitFade.style.opacity = f.exitO.toFixed(3);
      }

      if (f.section !== shownSection) {
        shownSection = f.section;
        stopButtons.forEach((btn) => {
          btn.classList.toggle('on', Number(btn.getAttribute('data-act')) === shownSection);
        });
      }
    };

    const syncPastBridge = () => {
      const rect = track.getBoundingClientRect();
      const past = rect.bottom <= window.innerHeight * 0.55;
      document.body.classList.toggle('past-bridge', past);
    };

    const tick = () => {
      raf = 0;
      const goal = getTarget();
      cur = cur < 0 || reducedMotionQuery.matches ? goal : cur + (goal - cur) * 0.14;
      if (Math.abs(goal - cur) < 0.0004) cur = goal;
      paint(cur);
      syncPastBridge();
      if (cur !== goal) raf = requestAnimationFrame(tick);
    };

    const kick = () => {
      syncPastBridge();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick, { passive: true });
    reducedMotionQuery.addEventListener('change', kick);

    // Jump buttons inside the Stone Bridge stage
    document.querySelectorAll('[data-stage-go]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const stopKey = btn.getAttribute('data-stage-go');
        if (!stopKey || !(stopKey in STOPS)) return;
        const r = track.getBoundingClientRect();
        const run = r.height - pin.clientHeight;
        const destY = Math.max(0, window.scrollY + r.top + STOPS[stopKey] * run + 2);
        window.scrollTo({
          top: destY,
          behavior: reducedMotionQuery.matches ? 'auto' : 'smooth'
        });
      });
    });

    // Act 3 horizontal frosted cards arrow stepper
    if (cardsRow && prevArrow && nextArrow) {
      const cards = Array.from(cardsRow.children);
      let slide = 0;

      const getMaxSlide = () => {
        if (!cards.length) return 0;
        const cardWidth = cards[0].getBoundingClientRect().width;
        const gap = parseFloat(window.getComputedStyle(cardsRow).gap) || 12;
        const visibleApprox = Math.max(1, Math.floor((pin.clientWidth * 0.86) / (cardWidth + gap)));
        return Math.max(1, cards.length - visibleApprox);
      };

      const renderSlide = () => {
        const maxSlide = getMaxSlide();
        slide = Math.min(slide, maxSlide);
        cardsRow.style.transform = `translateX(calc((var(--cw) + var(--gap)) * ${-slide}))`;
        prevArrow.disabled = slide === 0;
        nextArrow.disabled = slide >= maxSlide;
      };

      prevArrow.addEventListener('click', () => {
        slide = Math.max(0, slide - 1);
        renderSlide();
      });

      nextArrow.addEventListener('click', () => {
        slide = Math.min(getMaxSlide(), slide + 1);
        renderSlide();
      });

      window.addEventListener('resize', renderSlide, { passive: true });
      renderSlide();
    }
  };

  initStoneBridgeStage();

  // ==========================================================================
  // 4. SCROLL SPY (HEADER PILL + TABLE OF CONTENTS)
  // ==========================================================================
  const navLinks = document.querySelectorAll('.pill-nav-link[data-section], .toc-link[data-section]');
  const trackedIds = ['travessia', 'sobre', 'exp', 'projetos', 'competencias', 'formacao', 'contato'];
  const trackedEls = trackedIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const updateActiveSection = () => {
    const probeY = window.scrollY + 180;
    let currentId = 'travessia';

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
  };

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
  // 5. SCROLL REVEAL SUAVE (BLUR-TO-SHARP)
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
  // 6. CÓPIA RÁPIDA DE E-MAIL COM FEEDBACK VISUAL (TOAST)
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
      showToast('E-mail copiado para a área de transferência!');
    } catch (err) {
      console.error('Falha ao copiar:', err);
      showToast('E-mail: ' + emailToCopy);
    }
  };

  copyBtns.forEach((btn) => btn.addEventListener('click', copyEmailToClipboard));

  // ==========================================================================
  // 7. BOTÃO VOLTAR À PONTE & SMOOTH SCROLL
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

  const scrollToElement = (targetEl, targetId = '') => {
    if (!targetEl) return;
    if (targetId === '#travessia') {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
      return;
    }
    const headerOffset = targetId === '#sobre' ? 24 : 80;
    const elementPosition = targetEl.getBoundingClientRect().top;
    const offsetPosition = Math.max(0, elementPosition + window.scrollY - headerOffset);

    window.scrollTo({
      top: offsetPosition,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  };

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || !targetId) return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        scrollToElement(targetEl, targetId);
      }
    });
  });

  // ==========================================================================
  // 8. CARROSSEL ANIMADO DE PROJETOS (LOOP INFINITO, AUTOPLAY, SWIPE & DOTS)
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

    if (!carousel || !viewport || !track) return null;

    const origSlides = Array.from(track.children);
    const total = origSlides.length;
    if (total === 0) return null;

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
      const normalized = ((targetLogical % total) + total) % total;
      const currentLogical = getLogicalIndex();
      if (normalized === currentLogical) return;
      moveBy(normalized - currentLogical);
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

    return {
      jumpTo: (idx) => {
        goToRealIndex(idx);
        restartAutoplay();
      }
    };
  };

  const carouselApi = initProjectsCarousel();

  // Conecta os cards da Vitrine na Ponte diretamente ao carrossel completo em #projetos
  if (carouselApi) {
    const projetosSection = document.getElementById('projetos');
    document.querySelectorAll('[data-jump-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-jump-project'));
        if (!Number.isNaN(idx)) {
          carouselApi.jumpTo(idx);
        }
        if (projetosSection) {
          scrollToElement(projetosSection, '#projetos');
        }
      });
    });
  }
});
