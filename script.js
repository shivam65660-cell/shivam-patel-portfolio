(() => {
  const canvas = document.getElementById('matrix');
  const ctx = canvas?.getContext('2d');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0, height = 0, drops = [], fontSize = 14, frame = 0;
  const chars = '01アイウエオカキクケコ<>/{}[]$#';

  function resizeMatrix() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = Math.floor(width * dpr); canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fontSize = width < 600 ? 16 : 14;
    drops = Array.from({ length: Math.ceil(width / fontSize) }, () => Math.random() * -45);
  }
  function drawMatrix() {
    if (!ctx || reducedMotion) return;
    ctx.fillStyle = 'rgba(7, 11, 12, 0.12)';
    ctx.fillRect(0, 0, width, height);
    ctx.font = `${fontSize}px monospace`;
    drops.forEach((y, i) => {
      const char = chars[Math.floor(Math.random() * chars.length)];
      const alpha = Math.random() * 0.35 + 0.08;
      ctx.fillStyle = `rgba(92, 230, 157, ${alpha})`;
      ctx.fillText(char, i * fontSize, y * fontSize);
      if (y * fontSize > height && Math.random() > 0.978) drops[i] = 0;
      else drops[i] += 0.28 + Math.random() * 0.2;
    });
    frame = window.requestAnimationFrame(drawMatrix);
  }
  if (canvas && ctx && !reducedMotion) {
    resizeMatrix();
    drawMatrix();
    let resizeTimer;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resizeMatrix, 120);
    }, { passive: true });
  }

  const menuButton = document.getElementById('menuToggle');
  const nav = document.getElementById('siteNav');
  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    menuButton.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
    nav?.classList.toggle('open', !open);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
  }));

  const roleEl = document.getElementById('typedRole');
  const roles = ['Cybersecurity Consultant', 'VAPT & Application Security', 'Digital Forensics Enthusiast', 'C-DAC Master Trainer'];
  let roleIndex = 0, charIndex = roles[0].length, deleting = false;
  function typeRole() {
    if (!roleEl || reducedMotion) return;
    const current = roles[roleIndex];
    if (!deleting) {
      charIndex++;
      roleEl.textContent = current.slice(0, charIndex);
      if (charIndex >= current.length) { deleting = true; window.setTimeout(typeRole, 1500); return; }
    } else {
      charIndex--;
      roleEl.textContent = current.slice(0, charIndex);
      if (charIndex <= 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
    }
    window.setTimeout(typeRole, deleting ? 36 : 62);
  }
  if (!reducedMotion) window.setTimeout(typeRole, 1600);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  document.querySelectorAll('[data-copy]').forEach(button => {
    button.addEventListener('click', async () => {
      const value = button.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(value);
        const previous = button.textContent;
        button.textContent = 'COPIED';
        window.setTimeout(() => button.textContent = previous, 1400);
      } catch {
        button.textContent = 'SELECT EMAIL';
      }
    });
  });
  document.getElementById('year').textContent = new Date().getFullYear();
  window.addEventListener('pagehide', () => window.cancelAnimationFrame(frame));
})();
