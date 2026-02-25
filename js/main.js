// Navbar scroll shrink
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// Mobile nav toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Smooth close nav on link click (mobile)
navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// Theme toggle (light/dark)
const themeToggle = document.getElementById('themeToggle');
const bodyEl = document.body;
const savedTheme = localStorage.getItem('danu-theme');
if (savedTheme === 'dark') {
  bodyEl.setAttribute('data-theme', 'dark');
}
const applyThemeIcon = () => {
  if (!themeToggle) return;
  const isDark = bodyEl.getAttribute('data-theme') === 'dark';
  themeToggle.innerHTML = isDark ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
};
applyThemeIcon();

themeToggle?.addEventListener('click', () => {
  const isDark = bodyEl.getAttribute('data-theme') === 'dark';
  if (isDark) {
    bodyEl.removeAttribute('data-theme');
    localStorage.setItem('danu-theme', 'light');
  } else {
    bodyEl.setAttribute('data-theme', 'dark');
    localStorage.setItem('danu-theme', 'dark');
  }
  applyThemeIcon();
});
