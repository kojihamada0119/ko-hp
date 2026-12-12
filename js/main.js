/* ===========================
   Page Loader
=========================== */
window.addEventListener('load', () => {
  const loader = document.getElementById('page-loader');
  if (loader) {
    setTimeout(() => loader.classList.add('hidden'), 400);
  }
});

/* ===========================
   Navigation
=========================== */
const nav = document.querySelector('.nav');
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-menu a');

window.addEventListener('scroll', () => {
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
  const btn = document.getElementById('scroll-top');
  if (btn) btn.classList.toggle('visible', window.scrollY > 500);
});

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });
}

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (hamburger) hamburger.classList.remove('open');
    if (mobileMenu) mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Active nav link
(function setActiveNav() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

/* ===========================
   Scroll Top Button
=========================== */
const scrollTopBtn = document.getElementById('scroll-top');
if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ===========================
   Nature Particle Canvas
=========================== */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
  }
  resize();

  window.addEventListener('resize', () => {
    resize();
    particles = [];
    createParticles();
  });

  // Nature-inspired particle: gentle drift with slight wobble
  class Particle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * canvas.width;
      this.y = initial ? Math.random() * canvas.height : canvas.height + 10;
      this.size = Math.random() * 2.5 + 0.5;
      this.speedY = -(Math.random() * 0.4 + 0.1);
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.wobble = Math.random() * Math.PI * 2;
      this.wobbleSpeed = Math.random() * 0.02 + 0.005;
      this.wobbleRange = Math.random() * 1.5 + 0.5;
      this.opacity = Math.random() * 0.4 + 0.05;
      // Green palette: deep green, sage, light mint
      const colors = ['58, 125, 68', '74, 198, 120', '116, 198, 157', '45, 106, 79'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
      this.wobble += this.wobbleSpeed;
      this.x += this.speedX + Math.sin(this.wobble) * this.wobbleRange;
      this.y += this.speedY;
      if (this.y < -10 || this.x < -20 || this.x > canvas.width + 20) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
      ctx.fill();
    }
  }

  function createParticles() {
    const count = Math.min(60, Math.floor(canvas.width * canvas.height / 14000));
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  // Connect nearby particles with thin green lines
  function connectParticles() {
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          const alpha = (1 - dist / 100) * 0.08;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.strokeStyle = `rgba(58, 125, 68, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  createParticles();

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    connectParticles();
    requestAnimationFrame(animate);
  }

  animate();
}

/* ===========================
   Scroll Reveal
=========================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => observer.observe(el));
}

/* ===========================
   Counter Animation
=========================== */
function animateCounter(el, target, suffix = '', duration = 2200) {
  const startTime = performance.now();

  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out expo
    const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    el.textContent = Math.floor(eased * target).toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        animateCounter(el, parseInt(el.dataset.count), el.dataset.suffix || '');
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* ===========================
   Typing Animation
=========================== */
function initTyping() {
  const el = document.querySelector('.typing-text');
  if (!el) return;

  let words;
  try { words = JSON.parse(el.dataset.words); } catch (e) { return; }
  if (!words || !words.length) return;

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = words[wordIndex];
    if (isDeleting) {
      charIndex--;
      el.textContent = current.substring(0, charIndex);
    } else {
      charIndex++;
      el.textContent = current.substring(0, charIndex);
    }

    let speed = isDeleting ? 70 : 110;

    if (!isDeleting && charIndex === current.length) {
      setTimeout(() => { isDeleting = true; setTimeout(type, speed); }, 2500);
      return;
    }
    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      speed = 350;
    }
    setTimeout(type, speed);
  }
  type();
}

/* ===========================
   Card Hover Tilt
=========================== */
function initTiltEffect() {
  document.querySelectorAll('.card, .plan-card, .room-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -4;
      const rotateY = ((x - cx) / cx) * 4;
      card.style.transform = `translateY(-6px) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ===========================
   Reservation Form (Formspree)
=========================== */
function initReserveForm() {
  const form = document.getElementById('reserve-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    const msgEl = document.getElementById('form-message');
    const originalText = btn.textContent;

    btn.disabled = true;
    btn.textContent = '送信中...';
    if (msgEl) msgEl.className = 'form-message';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        form.reset();
        if (msgEl) {
          msgEl.className = 'form-message success';
          msgEl.textContent = 'ご予約リクエストを受け付けました。3営業日以内にメールにてご連絡いたします。';
        }
      } else {
        throw new Error('error');
      }
    } catch (err) {
      if (msgEl) {
        msgEl.className = 'form-message error';
        msgEl.textContent = '送信に失敗しました。お手数ですが、時間をおいて再度お試しください。';
      }
    } finally {
      btn.disabled = false;
      btn.textContent = originalText;
    }
  });
}

/* ===========================
   Smooth section entrance for page hero
=========================== */
function initPageHeroAnimation() {
  const pageHero = document.querySelector('.page-hero');
  if (!pageHero) return;
  pageHero.style.opacity = '0';
  pageHero.style.transform = 'translateY(20px)';
  pageHero.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  setTimeout(() => {
    pageHero.style.opacity = '1';
    pageHero.style.transform = 'translateY(0)';
  }, 200);
}

/* ===========================
   Init All
=========================== */
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initScrollReveal();
  initCounters();
  initTyping();
  initTiltEffect();
  initReserveForm();
  initPageHeroAnimation();
});
