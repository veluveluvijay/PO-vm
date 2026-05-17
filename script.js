/* ====================================================
   VELU MANOHARAN — PORTFOLIO INTERACTIONS
   © 2026 Velu Manoharan. All Rights Reserved.
   ==================================================== */

// ----- BOOT LOADER -----
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('boot-loader').classList.add('done');
  }, 2800);
});

// ----- MATRIX RAIN -----
(function initMatrix() {
  const canvas = document.getElementById('matrix-canvas');
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ01ABCDEF0xFFNIST'.split('');
  const fontSize = 14;
  let columns = Math.floor(canvas.width / fontSize);
  const drops = Array(columns).fill(1);

  function draw() {
    ctx.fillStyle = 'rgba(6, 9, 18, 0.06)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = `${fontSize}px JetBrains Mono`;

    for (let i = 0; i < drops.length; i++) {
      const ch = chars[Math.floor(Math.random() * chars.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;
      // first character brighter
      if (Math.random() > 0.975) {
        ctx.fillStyle = '#e8edf5';
      } else {
        ctx.fillStyle = '#00d4ff';
      }
      ctx.fillText(ch, x, y);

      if (y > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  setInterval(draw, 60);

  window.addEventListener('resize', () => {
    columns = Math.floor(canvas.width / fontSize);
    drops.length = columns;
    for (let i = 0; i < columns; i++) {
      if (!drops[i]) drops[i] = 1;
    }
  });
})();

// ----- CUSTOM CURSOR -----
(function initCursor() {
  if (window.matchMedia('(max-width: 768px)').matches) return;

  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const hoverables = document.querySelectorAll('a, button, .btn, .stack-card, .project-card, .channel');
  hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });
})();

// ----- LIVE UTC CLOCK -----
(function initClock() {
  const el = document.getElementById('nav-time');
  function tick() {
    const now = new Date();
    const h = String(now.getUTCHours()).padStart(2, '0');
    const m = String(now.getUTCMinutes()).padStart(2, '0');
    const s = String(now.getUTCSeconds()).padStart(2, '0');
    el.textContent = `${h}:${m}:${s} UTC`;
  }
  tick();
  setInterval(tick, 1000);
})();

// ----- SCROLL REVEAL -----
(function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.section-header, .about-bio, .about-card, .stack-card, .timeline-item, .project-card, .contact-inner > *'
  );
  targets.forEach(el => el.classList.add('scroll-reveal'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const idx = Array.from(entry.target.parentNode.children).indexOf(entry.target);
        entry.target.style.transitionDelay = (idx * 0.06) + 's';
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  targets.forEach(el => io.observe(el));
})();

// ----- SMOOTH SCROLL FOR NAV -----
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href');
    if (id.length > 1) {
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// ----- BADGE NUMBER SCRAMBLE -----
(function initBadgeScramble() {
  const badges = document.querySelectorAll('.badge-value');
  badges.forEach(badge => {
    const original = badge.innerHTML;
    let isAnimating = false;

    function scramble() {
      if (isAnimating) return;
      isAnimating = true;
      const chars = '0123456789';
      let iterations = 0;
      const numText = badge.textContent.replace(/[^0-9.]/g, '');
      const suffix = badge.querySelector('span')?.textContent || '';

      const interval = setInterval(() => {
        const scrambled = numText
          .split('')
          .map(c => c === '.' ? '.' : chars[Math.floor(Math.random() * chars.length)])
          .join('');
        badge.innerHTML = scrambled + (suffix ? `<span>${suffix}</span>` : '');
        iterations++;
        if (iterations > 8) {
          clearInterval(interval);
          badge.innerHTML = original;
          isAnimating = false;
        }
      }, 50);
    }

    setInterval(scramble, 6000 + Math.random() * 3000);
  });
})();

// ----- ACTIVE NAV LINK ON SCROLL -----
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}`
            ? 'var(--ink)'
            : '';
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => io.observe(s));
})();

// ----- KONAMI-STYLE EASTER EGG: type "hack" to flicker accent -----
(function initEasterEgg() {
  let buffer = '';
  document.addEventListener('keydown', (e) => {
    buffer += e.key.toLowerCase();
    if (buffer.length > 4) buffer = buffer.slice(-4);
    if (buffer === 'hack') {
      document.documentElement.style.setProperty('--accent', '#ff3864');
      setTimeout(() => {
        document.documentElement.style.setProperty('--accent', '#00d4ff');
      }, 1200);
      buffer = '';
    }
  });
})();
