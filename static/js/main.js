document.addEventListener('DOMContentLoaded', () => {
  initSmoothScroll();
  initBackToTop();
  initLazyLoading();
  initThemeToggle();
  initContactValidation();
});

// Smooth scrolling for in-page hash links
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href*="#"]');

  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;

      const hashIndex = href.indexOf('#');
      const id = href.slice(hashIndex + 1);
      if (!id) return;

      const target = document.getElementById(id);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// Back-to-top button (uses flex to keep the circular arrow centered)
function initBackToTop() {
  const button = document.getElementById('back-to-top-btn');
  if (!button) return;

  const toggleVisibility = () => {
    const scrollTop = document.body.scrollTop || document.documentElement.scrollTop;
    button.style.display = scrollTop > 20 ? 'flex' : 'none';
  };

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  toggleVisibility();

  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Lazy loading for media and embeds
function initLazyLoading() {
  const selector = [
    'img',
    'video',
    'iframe[src*="youtube.com"]',
    'blockquote.twitter-tweet',
    'blockquote.instagram-media',
  ].join(', ');

  document.querySelectorAll(selector).forEach((element) => {
    if (!element.hasAttribute('loading')) {
      element.setAttribute('loading', 'lazy');
    }
  });
}

// Dark / light mode toggle with localStorage persistence
function initThemeToggle() {
  const toggleSwitch = document.querySelector('#checkbox');
  const currentTheme = localStorage.getItem('theme');

  if (currentTheme === 'dark') {
    document.body.classList.add('dark-mode');
    if (toggleSwitch) toggleSwitch.checked = true;
  }

  if (!toggleSwitch) return;

  toggleSwitch.addEventListener('change', (event) => {
    const isDark = event.target.checked;
    document.body.classList.toggle('dark-mode', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}

// Contact form input validators (safe if form is commented out)
function initContactValidation() {
  const form = document.querySelector('form[name="contact"]');
  if (!form) return;

  const nameInput = form.querySelector('input[name="name"]');
  const emailInput = form.querySelector('input[name="email"]');
  const subjectInput = form.querySelector('input[name="subject"]');
  const messageInput = form.querySelector('textarea[name="message"]');

  const validators = [
    [
      nameInput,
      (value) => (value === '' ? 'Name is required' : ''),
    ],
    [
      emailInput,
      (value) => {
        if (value === '') return 'Email is required';
        return isValidEmail(value) ? '' : 'Please enter a valid email address';
      },
    ],
    [
      subjectInput,
      (value) => (value === '' ? 'Subject is required' : ''),
    ],
    [
      messageInput,
      (value) => (value === '' ? 'Message is required' : ''),
    ],
  ];

  validators.forEach(([input, getMessage]) => {
    if (!input) return;
    const validate = () => input.setCustomValidity(getMessage(input.value.trim()));
    input.addEventListener('input', validate);
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Modal helpers
function openModal(src) {
  const modal = document.getElementById('myModal');
  const modalImage = document.getElementById('modalImage');
  if (!modal || !modalImage) return;

  modal.style.display = 'block';
  modalImage.src = src;
}

function closeModal() {
  const modal = document.getElementById('myModal');
  if (!modal) return;
  modal.style.display = 'none';
}