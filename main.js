/* ============================================
   U-Automate — Interactions & Animations v2
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Navigation scroll effect ---
  const nav = document.getElementById('nav');
  const handleNavScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // --- Mobile menu ---
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    navToggle.classList.toggle('active');
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.classList.remove('active');
    });
  });

  // --- Scroll reveal ---
  const fadeElements = document.querySelectorAll('.fade-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -40px 0px', threshold: 0.1 });

  fadeElements.forEach(el => observer.observe(el));

  // --- Count-up animation ---
  const countElements = document.querySelectorAll('.count-up');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        animateCount(el, parseInt(el.dataset.target, 10));
        countObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  countElements.forEach(el => countObserver.observe(el));

  function animateCount(el, target) {
    const duration = 1200;
    const startTime = performance.now();
    function update(currentTime) {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  // --- Smooth scroll ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // --- Fixed CTA visibility ---
  const fixedCta = document.getElementById('fixedCta');
  const contactSection = document.getElementById('contact');

  if (fixedCta && contactSection) {
    const fixedCtaObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        // Hide when contact form is visible
        if (entry.isIntersecting) {
          fixedCta.classList.remove('visible');
        }
      });
    }, { threshold: 0.1 });

    fixedCtaObserver.observe(contactSection);

    // Show after scrolling past hero
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const heroHeight = document.getElementById('hero')?.offsetHeight || 500;

      if (scrollY > heroHeight * 0.6) {
        // Only show if contact section is not in view
        const contactRect = contactSection.getBoundingClientRect();
        if (contactRect.top > window.innerHeight) {
          fixedCta.classList.add('visible');
        } else {
          fixedCta.classList.remove('visible');
        }
      } else {
        fixedCta.classList.remove('visible');
      }
    }, { passive: true });
  }

  // --- Form handling (Google Forms POST compatible) ---
  const form = document.getElementById('contactForm');
  const success = document.getElementById('ctaSuccess');
  const submitBtn = document.getElementById('submitBtn');
  const note = document.querySelector('.cta-note');
  const iframe = document.getElementById('hidden_iframe');

  if (form && success) {
    let submitted = false;

    // 送信時：ブラウザの通常submitは止めない（= Google FormsにPOSTする）
    form.addEventListener('submit', () => {
      // HTML required があるので、ここでの手動バリデーションは不要
      submitted = true;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = '送信中...';
      }
    });

    // iframe load：送信後に表示切替（初回ロードは無視）
    if (iframe) {
      iframe.addEventListener('load', () => {
        if (!submitted) return;

        form.style.display = 'none';
        success.style.display = 'block';
        if (note) note.style.display = 'none';
      });
    } else {
      // iframeが無い場合の保険：数秒後に成功表示
      setTimeout(() => {
        if (!submitted) return;
        form.style.display = 'none';
        success.style.display = 'block';
        if (note) note.style.display = 'none';
      }, 2000);
    }
  }
});
