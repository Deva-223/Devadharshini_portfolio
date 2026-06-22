/* ============================================================
   DEVADHARSHINI PORTFOLIO — script.js
   ============================================================ */

/* ── LOADER ─────────────────────────────────────────────── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hide');
    document.body.classList.remove('loading');
  }, 1200);
});
document.body.classList.add('loading');

/* ── NAVBAR SCROLL EFFECT ────────────────────────────────── */
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ── ACTIVE NAV HIGHLIGHT ────────────────────────────────── */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

const highlightNav = () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
};
window.addEventListener('scroll', highlightNav);

/* ── TYPING ANIMATION ────────────────────────────────────── */
const roles = ['Frontend Developer', 'Web Developer', 'Junior Software Developer'];
let roleIndex = 0, charIndex = 0, isDeleting = false;
const typingEl = document.getElementById('typingText');

function type() {
  const current = roles[roleIndex];
  typingEl.textContent = isDeleting
    ? current.substring(0, charIndex--)
    : current.substring(0, charIndex++);

  let delay = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex > current.length) {
    delay = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }
  setTimeout(type, delay);
}
type();

/* ── SCROLL REVEAL ───────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal-up, .reveal-left, .reveal-right')];
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => entry.target.classList.add('in-view'), idx * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

/* ── ANIMATED SKILL BARS ─────────────────────────────────── */
const skillBars = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      bar.style.width = bar.dataset.width + '%';
      skillObserver.unobserve(bar);
    }
  });
}, { threshold: 0.3 });

skillBars.forEach(bar => skillObserver.observe(bar));

/* ── COUNTER ANIMATION ───────────────────────────────────── */
const counters = document.querySelectorAll('.stat-number');

const easeOut = (t) => 1 - Math.pow(1 - t, 3);

function animateCounter(el) {
  const target = +el.dataset.target;
  const duration = 1800;
  const start = performance.now();

  (function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    el.textContent = Math.floor(easeOut(progress) * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  })(start);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

counters.forEach(c => counterObserver.observe(c));

/* ── BACK TO TOP ─────────────────────────────────────────── */
const btt = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  btt.classList.toggle('visible', window.scrollY > 400);
});

btt.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── CONTACT FORM MOCK ───────────────────────────────────── */
function sendMessage() {
  const name = document.getElementById('cName').value.trim();
  const email = document.getElementById('cEmail').value.trim();
  const subject = document.getElementById('cSubject').value.trim();
  const message = document.getElementById('cMessage').value.trim();

  if (!name || !email || !subject || !message) {
    alert("Please fill all fields");
    return;
  }

  const whatsappNumber = "916369134393";

  const text =
`Hello Devadharshini,

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}`;

  window.open(
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
    "_blank"
  );
}

  // Show success (replace with actual form submission logic)
  success.classList.remove('d-none');
  document.getElementById('cName').value    = '';
  document.getElementById('cEmail').value   = '';
  document.getElementById('cSubject').value = '';
  document.getElementById('cMessage').value = '';

  setTimeout(() => success.classList.add('d-none'), 5000);


/* ── RESUME PLACEHOLDER LOGIC ────────────────────────────── */
// Hide placeholder overlay if PDF loads successfully
const iframe = document.querySelector('.resume-iframe');
if (iframe) {
  iframe.addEventListener('load', () => {
    const overlay = document.getElementById('resumePlaceholder');
    // If src is a real file (not placeholder), hide overlay
    if (iframe.src && !iframe.src.endsWith('resume.pdf') || iframe.contentDocument) {
      if (overlay) overlay.style.display = 'none';
    }
  });
}

/* ── SMOOTH SCROLL (for old browsers) ───────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Close mobile nav if open
      const navMenu = document.getElementById('navMenu');
      if (navMenu.classList.contains('show')) {
        document.querySelector('.navbar-toggler').click();
      }
    }
  });
});

/* ── HERO BACKGROUND PARALLAX (subtle) ──────────────────── */
const heroBg = document.querySelector('.hero-bg-effect');
window.addEventListener('scroll', () => {
  if (heroBg) {
    heroBg.style.transform = `translateY(${window.scrollY * 0.15}px)`;
  }
});
