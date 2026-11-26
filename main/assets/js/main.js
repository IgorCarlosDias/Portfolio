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
      showToast('E-mail copiado para a área de transferência!');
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
