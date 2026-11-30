'use strict';

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

const progressBar = document.querySelector('.scroll-progress span');
if (progressBar) {
  let frame = 0;
  const updateProgress = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const progress = range > 0 ? window.scrollY / range : 0;
      progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    });
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();
}

const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('#site-nav');
const navLinks = siteNav ? [...siteNav.querySelectorAll('a[href^="#"]')] : [];

function closeNavigation({ returnFocus = false } = {}) {
  if (!navToggle || !siteNav) return;
  navToggle.setAttribute('aria-expanded', 'false');
  siteNav.classList.remove('is-open');
  if (returnFocus) navToggle.focus({ preventScroll: true });
}

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    siteNav.classList.toggle('is-open', !isOpen);
  });

  siteNav.addEventListener('click', (event) => {
    if (event.target.closest('a[href^="#"]')) closeNavigation();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
      closeNavigation({ returnFocus: true });
    }
  });

  document.addEventListener('pointerdown', (event) => {
    if (navToggle.getAttribute('aria-expanded') === 'true'
      && !siteNav.contains(event.target)
      && !navToggle.contains(event.target)) closeNavigation();
  });

  window.addEventListener('resize', () => {
    if (window.matchMedia('(min-width: 801px)').matches) closeNavigation();
  });
}

const previousRoleDetails = document.querySelector('#ckl-details');
if (previousRoleDetails) {
  document.querySelectorAll('a[href="#ckl-details"]').forEach((link) => {
    link.addEventListener('click', () => { previousRoleDetails.open = true; });
  });
}

const caseStudyToc = document.querySelector('.case-study-toc');
if (caseStudyToc) {
  const wideCaseStudy = window.matchMedia('(min-width: 801px)');
  const syncCaseStudyToc = () => { caseStudyToc.open = wideCaseStudy.matches; };
  syncCaseStudyToc();
  wideCaseStudy.addEventListener('change', syncCaseStudyToc);
}

if ('IntersectionObserver' in window && navLinks.length) {
  const observed = navLinks
    .map((link) => [document.querySelector(link.hash), link])
    .filter(([section]) => section);

  const observer = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach((link) => {
      if (link.hash === `#${visible.target.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.15, 0.35, 0.6] });

  observed.forEach(([section]) => observer.observe(section));
}

const caseStudyLinks = [...document.querySelectorAll('.case-study-nav a[href^="#"]')];
if ('IntersectionObserver' in window && caseStudyLinks.length) {
  const observed = caseStudyLinks
    .map((link) => [document.querySelector(link.hash), link])
    .filter(([section]) => section);

  const observer = new IntersectionObserver(() => {
    const readingLine = window.innerHeight * 0.25;
    const currentSection = observed
      .map(([section]) => section)
      .filter((section) => section.getBoundingClientRect().top <= readingLine)
      .sort((a, b) => b.getBoundingClientRect().top - a.getBoundingClientRect().top)[0]
      ?? observed.map(([section]) => section)
        .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0];

    caseStudyLinks.forEach((link) => {
      if (currentSection && link.hash === `#${currentSection.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.15, 0.35, 0.6] });

  observed.forEach(([section]) => observer.observe(section));
}

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealTargets = [...document.querySelectorAll(
  '.experience-intro, .experience-timeline, .study-note, .work-intro, .initiative, .work-threads, .direction-intro, .career-path, .lab-area, .principles-main, .contact-main'
)];
let revealObserver = null;

if (!motionPreference.matches) {
  document.documentElement.classList.add('motion-ready');

  if ('IntersectionObserver' in window && revealTargets.length) {
    try {
      revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

      revealTargets.forEach((target) => {
        target.classList.add('reveal-on-scroll');
        revealObserver.observe(target);
      });
    } catch {
      document.documentElement.classList.remove('motion-ready');
      revealTargets.forEach((target) => target.classList.remove('reveal-on-scroll', 'is-visible'));
    }
  }
}

motionPreference.addEventListener('change', (event) => {
  if (!event.matches) return;
  document.documentElement.classList.remove('motion-ready');
  revealObserver?.disconnect();
  revealTargets.forEach((target) => target.classList.remove('reveal-on-scroll', 'is-visible'));
});

const themeToggle = document.querySelector('.theme-toggle');
const themePreferenceKey = 'portfolio-theme';
const systemTheme = window.matchMedia('(prefers-color-scheme: light)');

function getSavedTheme() {
  try {
    const value = localStorage.getItem(themePreferenceKey);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function setTheme(theme, { persist = false } = {}) {
  document.documentElement.dataset.theme = theme;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.content = theme === 'light' ? '#f3f5f2' : '#101316';
  if (themeToggle) {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    themeToggle.setAttribute('aria-label', `Switch to ${nextTheme} mode`);
    themeToggle.title = `Switch to ${nextTheme} mode`;
  }
  if (persist) {
    try { localStorage.setItem(themePreferenceKey, theme); } catch {}
  }
}

if (themeToggle) {
  setTheme(document.documentElement.dataset.theme || (systemTheme.matches ? 'light' : 'dark'));
  themeToggle.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme, { persist: true });
  });
  systemTheme.addEventListener('change', (event) => {
    if (!getSavedTheme()) setTheme(event.matches ? 'light' : 'dark');
  });
  window.addEventListener('storage', (event) => {
    if (event.key !== themePreferenceKey) return;
    const theme = event.newValue === 'light' || event.newValue === 'dark'
      ? event.newValue
      : systemTheme.matches ? 'light' : 'dark';
    setTheme(theme);
  });
}
