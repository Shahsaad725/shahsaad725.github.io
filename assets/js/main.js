(() => {
  'use strict';
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Persistent light/dark theme. Dark is the default; the visitor's choice is saved locally.
  const themeButtons = $$('.theme-toggle');
  const themeMeta = $('meta[name="theme-color"]');
  const applyTheme = theme => {
    const safeTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = safeTheme;
    themeButtons.forEach(button => {
      const lightNow = safeTheme === 'light';
      button.setAttribute('aria-pressed', String(lightNow));
      button.setAttribute('aria-label', lightNow ? 'Switch to dark theme' : 'Switch to light theme');
      button.title = lightNow ? 'Switch to dark theme' : 'Switch to light theme';
      const icon = $('.theme-icon', button);
      const label = $('.theme-label', button);
      if (icon) icon.textContent = lightNow ? '☾' : '☼';
      if (label) label.textContent = lightNow ? 'Light' : 'Dark';
    });
    if (themeMeta) themeMeta.setAttribute('content', safeTheme === 'light' ? '#f4f7fc' : '#080b17');
  };
  let savedTheme = 'dark';
  try { savedTheme = localStorage.getItem('saad-portfolio-theme') || 'dark'; } catch { /* Storage can be disabled. */ }
  applyTheme(savedTheme);
  themeButtons.forEach(button => button.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(next);
    try { localStorage.setItem('saad-portfolio-theme', next); } catch { /* The theme still works for this page view. */ }
  }));

  // Scroll-linked header progress line.
  const progress = $('#scroll-progress-bar');
  let scrollQueued = false;
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progress) progress.style.width = `${Math.min(100, Math.max(0, amount))}%`;
    scrollQueued = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollQueued) { window.requestAnimationFrame(updateProgress); scrollQueued = true; }
  }, { passive: true });
  updateProgress();

  // Mobile navigation with Escape and outside-click support.
  const menuButton = $('.menu-toggle');
  const nav = $('.site-nav');
  if (menuButton && nav) {
    const closeMenu = () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      nav.classList.remove('is-open');
    };
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('is-open', !isOpen);
    });
    $$('.site-nav a, .site-nav button').forEach(link => link.addEventListener('click', event => {
      if (!event.currentTarget.classList.contains('theme-toggle')) closeMenu();
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); menuButton.focus(); }
    });
    document.addEventListener('pointerdown', event => {
      if (nav.classList.contains('is-open') && !nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  // Hero name: character-by-character reveal with accessible full-name label.
  if (!reduceMotion) {
    const heroTitle = $('.hero-title');
    const nameWords = $$('.hero-title .name-word');
    let letterIndex = 0;
    nameWords.forEach(word => {
      const fragment = document.createDocumentFragment();
      Array.from(word.textContent).forEach(character => {
        const letter = document.createElement('span');
        letter.className = 'name-letter';
        letter.setAttribute('aria-hidden', 'true');
        letter.style.setProperty('--letter-index', letterIndex++);
        letter.textContent = character;
        fragment.appendChild(letter);
      });
      word.replaceChildren(fragment);
    });
    if (heroTitle && letterIndex) heroTitle.classList.add('letters-ready');
  }

  // Scroll reveal choreography.
  const revealItems = $$('.reveal');
  revealItems.forEach(item => item.style.setProperty('--delay', `${Math.min(Number(item.dataset.delay || 0), 500)}ms`));
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('is-visible'));
  const main = $('main');
  if (main) main.classList.add('page-enter');

  // Project filters + live search work together.
  const filters = $$('.filter-button');
  const cards = $$('.project-card');
  const searchInput = $('#project-search-input');
  const resultLabel = $('#project-results');
  const emptyState = $('#project-empty');
  let activeFilter = 'all';
  const filterProjects = () => {
    const query = (searchInput?.value || '').trim().toLowerCase();
    let visibleCount = 0;
    cards.forEach(card => {
      const categoryMatch = activeFilter === 'all' || card.dataset.category === activeFilter;
      const searchMatch = !query || card.textContent.toLowerCase().includes(query);
      const visible = categoryMatch && searchMatch;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    if (resultLabel) resultLabel.textContent = `Showing ${visibleCount} of ${cards.length} projects`;
    if (emptyState) emptyState.hidden = visibleCount !== 0;
  };
  filters.forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter || 'all';
    filters.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    filterProjects();
  }));
  searchInput?.addEventListener('input', filterProjects);
  if (cards.length) filterProjects();

  // Copy personal name.
  const copyButton = $('.copy-link');
  const copyFeedback = $('.copy-feedback');
  if (copyButton) copyButton.addEventListener('click', async () => {
    const value = copyButton.dataset.copy || 'Shah Saad Dotani';
    try { await navigator.clipboard.writeText(value); if (copyFeedback) copyFeedback.textContent = 'Name copied to clipboard ✓'; }
    catch { if (copyFeedback) copyFeedback.textContent = `Copy this: ${value}`; }
  });

  // Share the current portfolio using native share where available, clipboard otherwise.
  const shareButton = $('.share-site');
  const shareFeedback = $('.share-feedback');
  if (shareButton) shareButton.addEventListener('click', async () => {
    const shareData = { title: 'Shah Saad — Portfolio', text: 'Explore Shah Saad’s portfolio.', url: new URL('index.html', window.location.href).href };
    try {
      if (navigator.share) { await navigator.share(shareData); if (shareFeedback) shareFeedback.textContent = 'Share sheet opened ✓'; }
      else if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(shareData.url); if (shareFeedback) shareFeedback.textContent = 'Portfolio link copied ✓'; }
      else if (shareFeedback) shareFeedback.textContent = `Copy this link: ${shareData.url}`;
    } catch (error) {
      if (error?.name !== 'AbortError' && shareFeedback) shareFeedback.textContent = 'Sharing was unavailable. Copy the page URL from your browser.';
    }
  });

  // Magnetic movement for primary buttons on pointer devices.
  if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.magnetic').forEach(button => {
      button.addEventListener('pointermove', event => {
        const box = button.getBoundingClientRect();
        button.style.transform = `translate(${((event.clientX - box.left - box.width / 2) * .08).toFixed(1)}px, ${((event.clientY - box.top - box.height / 2) * .12).toFixed(1)}px)`;
      });
      button.addEventListener('pointerleave', () => { button.style.transform = ''; });
    });
  }

  // Count-up highlights when they enter view.
  const counters = $$('[data-count]');
  if (counters.length && !reduceMotion && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      const target = Number(element.dataset.count);
      const decimals = Number(element.dataset.decimals || 0);
      const start = performance.now();
      const tick = now => {
        const progressValue = Math.min((now - start) / 1300, 1);
        element.textContent = (target * (1 - Math.pow(1 - progressValue, 4))).toFixed(decimals);
        if (progressValue < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObserver.unobserve(element);
    }), { threshold: .5 });
    counters.forEach(counter => counterObserver.observe(counter));
  }

  // Pointer-aware card glow and restrained 3D tilt.
  if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const motionCards = $$('.feature-card, .value-item, .skill-group, .project-card, .leadership-card, .achievement-stat, .learning-card');
    motionCards.forEach(card => {
      card.classList.add('motion-card');
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty('--spot-x', `${Math.round(x * 100)}%`);
        card.style.setProperty('--spot-y', `${Math.round(y * 100)}%`);
        card.style.setProperty('--tilt-x', `${((x - .5) * 4.2).toFixed(2)}deg`);
        card.style.setProperty('--tilt-y', `${((.5 - y) * 4.2).toFixed(2)}deg`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--tilt-x', '0deg'); card.style.setProperty('--tilt-y', '0deg');
        card.style.setProperty('--spot-x', '50%'); card.style.setProperty('--spot-y', '50%');
      });
    });
  }

  // Small floating back-to-top control appears after the visitor scrolls.
  const topButton = document.createElement('button');
  topButton.className = 'back-to-top-floating';
  topButton.type = 'button';
  topButton.setAttribute('aria-label', 'Back to top');
  topButton.title = 'Back to top';
  topButton.textContent = '↑';
  document.body.appendChild(topButton);
  const updateTopButton = () => topButton.classList.toggle('is-visible', window.scrollY > 520);
  window.addEventListener('scroll', updateTopButton, { passive: true });
  updateTopButton();
  topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
