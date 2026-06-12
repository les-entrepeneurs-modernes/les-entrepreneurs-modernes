/* ============================================================
   LES ENTREPRENEURS MODERNES™ — script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. ACTIVE NAV LINK ── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── 2. STICKY HEADER ── */
  const header = document.querySelector('.header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 80);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ── 3. MOBILE NAV TOGGLE ── */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── 4. SCROLL REVEAL ── */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* ── 5. COUNTER ANIMATION ── */
  const counters = document.querySelectorAll('.counter');
  if (counters.length) {
    const easeOutQuart = t => 1 - Math.pow(1 - t, 4);
    const animateCounter = (el) => {
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const duration = 1500;
      const start = performance.now();
      const update = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const value = Math.round(easeOutQuart(progress) * target);
        el.textContent = prefix + value + suffix;
        if (progress < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
    };
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => counterObserver.observe(c));
  }

  /* ── 6. FAQ ACCORDION ── */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = answer.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-answer.open').forEach(a => {
        a.classList.remove('open');
        a.closest('.faq-item').querySelector('.faq-question').classList.remove('active');
      });
      // Open clicked if was closed
      if (!isOpen) {
        answer.classList.add('open');
        btn.classList.add('active');
      }
    });
  });

  /* ── 7. MARQUEE PAUSE ON HOVER ── */
  document.querySelectorAll('.marquee-track').forEach(track => {
    track.addEventListener('mouseenter', () => track.style.animationPlayState = 'paused');
    track.addEventListener('mouseleave', () => track.style.animationPlayState = 'running');
  });

  /* ── 8. TESTIMONIALS CAROUSEL (mobile) ── */
  const carouselTrack = document.querySelector('.carousel-track');
  const dotsContainer = document.querySelector('.carousel-dots');
  if (carouselTrack && dotsContainer) {
    const cards = carouselTrack.querySelectorAll('.testimonial-card');
    let current = 0;
    // Create dots
    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.classList.add('carousel-dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    });
    const goTo = (idx) => {
      current = Math.max(0, Math.min(idx, cards.length - 1));
      carouselTrack.style.transform = `translateX(calc(-${current} * (85vw + 16px)))`;
      dotsContainer.querySelectorAll('.carousel-dot').forEach((d, i) => {
        d.classList.toggle('active', i === current);
      });
    };
    // Touch swipe
    let startX = 0;
    carouselTrack.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    carouselTrack.addEventListener('touchend', e => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
    });
  }

  /* ── 9. CURSOR GLOW (desktop only) ── */
  if (window.matchMedia('(pointer: fine)').matches) {
    const glow = document.getElementById('cursorGlow');
    if (glow) {
      document.addEventListener('mousemove', e => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
      }, { passive: true });
    }
  }

  /* ── 10. SMOOTH ANCHOR SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
      }
    });
  });

  /* ── 11. PARTICLES (Hero) ── */
  const particlesContainer = document.querySelector('.particles');
  if (particlesContainer) {
    for (let i = 0; i < 18; i++) {
      const p = document.createElement('div');
      p.classList.add('particle');
      p.style.cssText = `
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        --d: ${3 + Math.random() * 5}s;
        --delay: ${Math.random() * 4}s;
        width: ${1 + Math.random() * 3}px;
        height: ${1 + Math.random() * 3}px;
        opacity: ${0.2 + Math.random() * 0.6};
      `;
      particlesContainer.appendChild(p);
    }
  }

  /* ── 12. HERO TYPEWRITER EFFECT ── */
  const typeEl = document.querySelector('.hero-type');
  if (typeEl) {
    const words = typeEl.dataset.words ? typeEl.dataset.words.split('|') : [];
    if (words.length > 1) {
      let wi = 0, ci = 0, deleting = false;
      const type = () => {
        const word = words[wi];
        typeEl.textContent = deleting ? word.substring(0, ci--) : word.substring(0, ci++);
        let speed = deleting ? 60 : 100;
        if (!deleting && ci > word.length) { deleting = true; speed = 1800; }
        if (deleting && ci < 0) { deleting = false; wi = (wi + 1) % words.length; ci = 0; speed = 300; }
        setTimeout(type, speed);
      };
      type();
    }
  }

  /* ── 13. FLOW STEPS STAGGER REVEAL ── */
  const flowSteps = document.querySelectorAll('.flow-step');
  if (flowSteps.length) {
    const flowObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        flowSteps.forEach((step, i) => {
          setTimeout(() => step.style.opacity = '1', i * 120);
        });
        flowObserver.disconnect();
      }
    }, { threshold: 0.2 });
    flowSteps.forEach(s => { s.style.opacity = '0'; s.style.transition = 'opacity 0.5s ease'; });
    const flowSection = document.querySelector('.flow-diagram');
    if (flowSection) flowObserver.observe(flowSection);
  }

  /* ── 14. CONTACT FORM FEEDBACK ── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.textContent = '✓ Message envoyé !';
      btn.style.background = 'linear-gradient(135deg, #10B981, #059669)';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
        btn.disabled = false;
        contactForm.reset();
      }, 3500);
    });
  }

});
