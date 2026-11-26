/**
 * Portfólio Profissional - Igor Carlos Dias
 * JavaScript Vanilla Puro (ES6+) - Zero Dependências
 * Funcionalidades: navbar com scroll spy, menu mobile, scroll reveal suave,
 * carrossel animado de projetos, cópia de e-mail para a área de transferência e voltar ao topo.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
    navbar.classList.toggle('scrolled', window.scrollY > 24);
  };

  const updateActiveNavLink = () => {
    let currentId = 'home';
    const scrollPosition = window.scrollY + 140;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentId = section.getAttribute('id') || 'home';
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
      handleNavbarScroll();
      updateActiveNavLink();
      scrollTicking = false;
    });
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
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('open')) {
      closeDrawer();
    }
  });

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
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // ==========================================================================
  // 5. CÓPIA RÁPIDA DE E-MAIL COM FEEDBACK VISUAL (TOAST)
  // ==========================================================================
  const emailToCopy = 'igor.carlos96@hotmail.com';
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

  if (footerCopyBtn) footerCopyBtn.addEventListener('click', copyEmailToClipboard);

  // ==========================================================================
  // 6. BOTÃO VOLTAR AO TOPO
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

  // ==========================================================================
  // 7. SMOOTH SCROLL PARA TODOS OS LINKS COM ÂNCORA
  // ==========================================================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || !targetId) return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 72;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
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

    if (!carousel || !viewport || !track) return;

    const origSlides = Array.from(track.children);
    const total = origSlides.length;
    if (total === 0) return;

    const AUTOPLAY_MS = 4200;
    const CLONES = Math.min(2, total);

    // Clona slides das extremidades para loop infinito sem salto visual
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

    // Controle de rotação automática
    let userPaused = prefersReducedMotion;
    let hoverPaused = false;
    let remainingMs = AUTOPLAY_MS;
    let lastTickStart = 0;
    let autoplayTimer = null;

    // Indicadores (dots)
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

    // Arraste por mouse / toque (swipe)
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
