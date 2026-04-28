/* ===== MAIN.JS — Shared across all pages ===== */

/* ===== MOBILE NAV TOGGLE ===== */
function toggleNav() {
  const nav = document.getElementById('mobileNav');
  if (nav) nav.classList.toggle('open');
}

/* ===== CLOSE NAV ON OUTSIDE CLICK ===== */
document.addEventListener('click', function (e) {
  const nav = document.getElementById('mobileNav');
  const toggle = document.querySelector('.nav-toggle');
  if (nav && nav.classList.contains('open')) {
    if (!nav.contains(e.target) && !toggle.contains(e.target)) {
      nav.classList.remove('open');
    }
  }
});

/* ===== NAVBAR SCROLL EFFECT ===== */
window.addEventListener('scroll', function () {
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    if (window.scrollY > 40) {
      navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.5)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  }
});

/* ===== FADE-IN ON SCROLL (Intersection Observer) ===== */
document.addEventListener('DOMContentLoaded', function () {
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  /* Apply observer to animatable elements */
  const animatables = document.querySelectorAll(
    '.project-card, .skill-group, .info-item, .about-grid, .stat'
  );

  animatables.forEach(function (el, i) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`;
    observer.observe(el);
  });
});

/* ===== VISIBLE CLASS HANDLER ===== */
document.head.insertAdjacentHTML('beforeend', `
  <style>
    .visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  </style>
`);









/* =========================================
   WHATSAPP CHAT WIDGET
   ========================================= */

// ⬇️ Replace with your actual WhatsApp number (country code + number, no + or spaces)
const WA_NUMBER = '234 906 016 3111';

const WA_GREETING = "Hi Linkwest! 👋 I found you through your website and I'd love to discuss a project with you.";

const AUTO_MESSAGE = "Hi there! 👋 Thanks for stopping by. How can I help you today? Feel free to send me a message and I'll get back to you quickly.";

// DOM refs
const waWidget  = document.getElementById('waWidget');
const waPopup   = document.getElementById('waPopup');
const waInput   = document.getElementById('waInput');
const waMsgTime = document.getElementById('waMsgTime');
const waTyping  = document.getElementById('waTypingText');
const waNotif   = document.getElementById('waNotifDot');

let waIsOpen    = false;
let waTyped     = false;

/* Toggle open/close */
function toggleWaChat() {
  waIsOpen = !waIsOpen;
  waWidget.classList.toggle('is-open', waIsOpen);

  if (waIsOpen && !waTyped) {
    waTyped = true;
    setWaTime();
    typeWaMessage(AUTO_MESSAGE);
    setTimeout(() => waInput.focus(), 400);
  }
}

/* Set current time on message */
function setWaTime() {
  const now = new Date();
  let h = now.getHours();
  let m = now.getMinutes();
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  m = m < 10 ? '0' + m : m;
  waMsgTime.textContent = `${h}:${m} ${ampm}`;
}

/* Typewriter animation for the auto message */
function typeWaMessage(text) {
  waTyping.innerHTML = '';
  let i = 0;
  const cursor = document.createElement('span');
  cursor.className = 'wa-cursor';
  waTyping.appendChild(cursor);

  const interval = setInterval(() => {
    if (i < text.length) {
      cursor.insertAdjacentText('beforebegin', text[i]);
      i++;
    } else {
      clearInterval(interval);
      cursor.remove();
    }
  }, 28);
}

/* Send user message to WhatsApp */
function sendToWhatsApp() {
  const userMsg = waInput.value.trim();
  const finalMsg = userMsg.length > 0 ? userMsg : WA_GREETING;
  const encodedMsg = encodeURIComponent(finalMsg);
  const waURL = `https://wa.me/${WA_NUMBER}?text=${encodedMsg}`;
  window.open(waURL, '_blank', 'noopener,noreferrer');
  waInput.value = '';
}

/* Allow Enter key to send */
function handleWaKey(event) {
  if (event.key === 'Enter') {
    sendToWhatsApp();
  }
}

/* Close popup on outside click */
document.addEventListener('click', function (e) {
  if (waIsOpen && !waWidget.contains(e.target)) {
    waIsOpen = false;
    waWidget.classList.remove('is-open');
  }
});

/* Show notification dot after 4 seconds if not opened yet */
setTimeout(() => {
  if (!waIsOpen) {
    waNotif.style.display = 'block';
  }
}, 4000);