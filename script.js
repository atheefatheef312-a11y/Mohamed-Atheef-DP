/* =========================
   ATHEEF'S NOVA PORTFOLIO — JS
   ========================= */

(function() {
  'use strict';

  /* -------- Storage helpers -------- */
  const store = {
    get(k, d) {
      try {
        const value = localStorage.getItem(k);
        return value === null ? d : JSON.parse(value);
      } catch (e) {
        console.error("Error retrieving from localStorage", e);
        return d;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, JSON.stringify(v));
      } catch (e) {
        console.error("Error saving to localStorage", e);
      }
    }
  };

  /* -------- Theme Management -------- */
  const themeToggle = document.getElementById('themeToggle');
  const customizer = document.getElementById('customizer');
  const customizeBtn = document.getElementById('customize');
  const accentPicker = document.getElementById('accentPicker');
  const themeType = document.getElementById('themeType');
  const neonToggle = document.getElementById('neonToggle');
  const resetTheme = document.getElementById('resetTheme');
  const root = document.documentElement;

  const THEME_KEY = 'tc-theme';
  const savedTheme = store.get(THEME_KEY, {
    dark: window.matchMedia('(prefers-color-scheme: dark)').matches,
    accent: '#6c7bff',
    neon: false
  });

  function applyTheme(config) {
    const {
      dark,
      accent,
      neon
    } = config;

    root.classList.toggle('light', !dark);
    root.classList.toggle('neon', neon);
    root.style.setProperty('--accent', accent);
    themeToggle.textContent = dark ? '☀️' : '🌙';
    themeType.checked = !dark;
    accentPicker.value = accent;
    neonToggle.checked = neon;

    store.set(THEME_KEY, config);
  }

  // Initial theme application
  applyTheme(savedTheme);

  // Event Listeners
  themeToggle.addEventListener('click', () => {
    const currentTheme = store.get(THEME_KEY, savedTheme);
    applyTheme({
      ...currentTheme,
      dark: !currentTheme.dark
    });
  });

  customizeBtn.addEventListener('click', () => customizer.showModal());
  customizer.querySelector('button[aria-label="Close"]').addEventListener('click', () => customizer.close());

  accentPicker.addEventListener('input', e => {
    const currentTheme = store.get(THEME_KEY, savedTheme);
    applyTheme({
      ...currentTheme,
      accent: e.target.value
    });
  });

  themeType.addEventListener('change', e => {
    const currentTheme = store.get(THEME_KEY, savedTheme);
    applyTheme({
      ...currentTheme,
      dark: !e.target.checked
    });
  });

  neonToggle.addEventListener('change', e => {
    const currentTheme = store.get(THEME_KEY, savedTheme);
    applyTheme({
      ...currentTheme,
      neon: e.target.checked
    });
  });

  resetTheme.addEventListener('click', () => {
    applyTheme({
      dark: window.matchMedia('(prefers-color-scheme: dark)').matches,
      accent: '#6c7bff',
      neon: false
    });
  });


  /* -------- Scroll Spy & Progress Bar -------- */
  const progress = document.getElementById('progress');
  const navLinks = [...document.querySelectorAll('#site-nav a')];
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href')));

  function onScroll() {
    const h = document.documentElement;
    const sc = h.scrollTop,
      max = h.scrollHeight - h.clientHeight;
    progress.style.width = `${(sc / Math.max(1, max)) * 100}%`;

    // Scroll spy
    const currentSection = sections.find(sec => sec.getBoundingClientRect().top <= 120) || sections[0];
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${currentSection.id}`));

    // "Back to top" button visibility
    document.getElementById('toTop').classList.toggle('show', sc > 400);
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  /* -------- Typing effect -------- */
  const typingEl = document.getElementById('typing');
  const roles = ["Frontend Developer", "UI/UX Enthusiast", "Problem Solver", "Lifelong Learner"];
  let r = 0,
    c = 0,
    back = false;

  function type() {
    const word = roles[r];
    typingEl.textContent = word.slice(0, c);
    if (!back && c < word.length) {
      c++;
      setTimeout(type, 80);
    } else if (back && c > 0) {
      c--;
      setTimeout(type, 35);
    } else {
      back = !back;
      if (!back) r = (r + 1) % roles.length;
      setTimeout(type, 900);
    }
  }
  type();

  /* -------- Projects data & rendering -------- */
  const projects = [{
    title: "Nova UI Kit",
    tags: ["ui", "web"],
    img: "https://images.unsplash.com/photo-1628109968461-12c82305367b?q=80&w=2070&auto=format&fit=crop",
    desc: "A component library with a glassmorphic and neon theme, built for modern web applications.",
    link: "#"
  }, {
    title: "Particles Play",
    tags: ["web"],
    img: "https://images.unsplash.com/photo-1549490349-064364057e93?q=80&w=1932&auto=format&fit=crop",
    desc: "A dynamic canvas-based particles system with interactive linking and physics simulation.",
    link: "#"
  }, {
    title: "Sketch ML",
    tags: ["ml", "web"],
    img: "https://images.unsplash.com/photo-1628109968461-12c82305367b?q=80&w=2070&auto=format&fit=crop",
    desc: "A small-scale machine learning demo for real-time sketch recognition using a neural network.",
    link: "#"
  }, {
    title: "Portfolio Lite",
    tags: ["ui"],
    img: "https://images.unsplash.com/photo-1582213782179-e0d16ac9b12f?q=80&w=1887&auto=format&fit=crop",
    desc: "A minimal resume site with a focus on accessibility and a perfect Lighthouse score.",
    link: "#"
  }];

  const grid = document.getElementById('projectGrid');
  const filterBtns = [...document.querySelectorAll('.chip')];
  const projectModal = document.getElementById('projectModal');

  function renderProjects(list) {
    grid.innerHTML = '';
    list.forEach(p => {
      const card = document.createElement('article');
      card.className = 'card reveal';
      card.innerHTML = `
        <h3>${p.title}</h3>
        <p class="muted">${p.desc}</p>
        <div class="tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>`;
      card.tabIndex = 0;
      card.addEventListener('click', () => openProject(p));
      card.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') openProject(p);
      });
      grid.appendChild(card);
    });
    createObserver('.reveal'); // Animate newly added elements
  }

  function openProject(p) {
    document.getElementById('pmTitle').textContent = p.title;
    document.getElementById('pmImg').src = p.img;
    document.getElementById('pmImg').alt = `Preview image for ${p.title}`;
    document.getElementById('pmDesc').textContent = p.desc;
    document.getElementById('pmLink').href = p.link;
    projectModal.showModal();

    const closeModal = () => projectModal.close();
    document.getElementById('pmClose').onclick = closeModal;
    projectModal.addEventListener('click', e => {
      if (e.target === projectModal) closeModal();
    });
    projectModal.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeModal();
    });
  }

  filterBtns.forEach(b => {
    b.addEventListener('click', () => {
      filterBtns.forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      const f = b.dataset.filter;
      renderProjects(f === 'all' ? projects : projects.filter(p => p.tags.includes(f)));
    });
  });

  renderProjects(projects);

  /* -------- Radial skills (SVG animate on view) -------- */
  function createRadialSkills() {
    const radials = document.querySelectorAll('.rad');
    radials.forEach(el => {
      const pct = Number(el.dataset.pct || 0);
      const label = el.dataset.label || '';
      const r = 54,
        circ = 2 * Math.PI * r;
      el.innerHTML = `
        <svg viewBox="0 0 120 120" aria-label="${label} ${pct}%">
          <circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--header-border)" stroke-width="12"/>
          <circle class="meter" cx="60" cy="60" r="${r}" fill="none" stroke="url(#grad)" stroke-width="12"
            stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${circ}"/>
          <defs>
            <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="var(--accent)"/>
              <stop offset="100%" stop-color="var(--accent-2)"/>
            </linearGradient>
          </defs>
          <text x="60" y="64" text-anchor="middle" fill="var(--text)" font-size="18" font-weight="800">${pct}%</text>
        </svg>
        <div class="label">${label}</div>
      `;
    });
  }
  createRadialSkills();

  function animateRads() {
    const rads = document.querySelectorAll('.rad');
    const animateObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const meter = e.target.querySelector('.meter');
          const pct = Number(e.target.dataset.pct || 0);
          const r = 54,
            circ = 2 * Math.PI * r;
          meter.style.strokeDashoffset = circ * (1 - pct / 100);
          animateObserver.unobserve(e.target);
        }
      });
    }, {
      threshold: 0.35
    });
    rads.forEach(el => animateObserver.observe(el));
  }
  animateRads();

  /* -------- Reusable Intersection Observer for reveal -------- */
  function createObserver(selector) {
    const elements = document.querySelectorAll(selector);
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('show');
          observer.unobserve(e.target);
        }
      });
    }, {
      threshold: 0.16
    });
    elements.forEach(el => observer.observe(el));
  }
  createObserver('.section');

  /* -------- Back to top -------- */
  document.getElementById('toTop').addEventListener('click', () => window.scrollTo({
    top: 0,
    behavior: 'smooth'
  }));

  /* -------- Accessible avatar click -------- */
  document.getElementById('avatar').addEventListener('click', () => {
    document.querySelector('#about').scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  });

  /* -------- Contact form (demo) -------- */
  document.getElementById('contactForm').addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = fd.get('name')?.trim();
    const email = fd.get('email')?.trim();
    const msg = fd.get('message')?.trim();

    if (!name || !email || !msg) {
      alert('Please fill all fields.');
      return;
    }

    // Simulate API call
    form.classList.add('submitting');
    await new Promise(r => setTimeout(r, 1500));
    form.classList.remove('submitting');

    alert('✅ Thanks! Your message has been recorded.');
    form.reset();
  });

  /* -------- Forced resume download -------- */
  document.getElementById('resumeDownloadBtn').addEventListener('click', function(e) {
    e.preventDefault();
    const url = this.href;
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Mohamed_Atheef_Resume.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  });

})();