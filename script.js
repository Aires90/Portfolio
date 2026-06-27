// ─────────────────────────────────────────────────
// 1. LOADING SCREEN
// ─────────────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2000);
});

// ─────────────────────────────────────────────────
// 2. CUSTOM CURSOR
// ─────────────────────────────────────────────────
const cursorDot = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');

if (window.matchMedia('(pointer: fine)').matches) {
  document.addEventListener('mousemove', (e) => {
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';

    // Smooth follow for ring
    requestAnimationFrame(() => {
      cursorRing.style.left = e.clientX + 'px';
      cursorRing.style.top = e.clientY + 'px';
    });
  });

  // Hover effect on interactive elements
  const hoverTargets = document.querySelectorAll('a, button, .tilt-card, input, textarea');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
  });
}

// ─────────────────────────────────────────────────
// 3. PARTICLE CANVAS BACKGROUND
// ─────────────────────────────────────────────────
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let mouse = { x: null, y: null, radius: 120 };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

document.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 1.5 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;
    this.opacity = Math.random() * 0.4 + 0.1;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    // Mouse repulsion
    if (mouse.x !== null) {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < mouse.radius) {
        const force = (mouse.radius - dist) / mouse.radius;
        this.x -= dx * force * 0.02;
        this.y -= dy * force * 0.02;
      }
    }

    // Wrap around edges
    if (this.x < 0) this.x = canvas.width;
    if (this.x > canvas.width) this.x = 0;
    if (this.y < 0) this.y = canvas.height;
    if (this.y > canvas.height) this.y = 0;
  }

  draw() {
    ctx.fillStyle = `rgba(139, 92, 246, ${this.opacity})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  // Adjust count based on screen size for performance
  const count = Math.min(Math.floor((canvas.width * canvas.height) / 12000), 120);
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }
}
initParticles();
window.addEventListener('resize', initParticles);

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 130) {
        const opacity = (1 - dist / 130) * 0.12;
        ctx.strokeStyle = `rgba(139, 92, 246, ${opacity})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  drawConnections();
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ─────────────────────────────────────────────────
// 4. TYPING EFFECT
// ─────────────────────────────────────────────────
const typedElement = document.getElementById('typed-text');
const phrases = [
  'Full Stack Developer',
  'React Enthusiast',
  'Next.js Developer',
  'UI/UX Aficionado',
  'Tailwind CSS Expert',
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const current = phrases[phraseIndex];

  if (!isDeleting) {
    typedElement.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeEffect, 2000); // pause at end
      return;
    }
    setTimeout(typeEffect, 80);
  } else {
    typedElement.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(typeEffect, 400);
      return;
    }
    setTimeout(typeEffect, 40);
  }
}
// Start typing after loader finishes
setTimeout(typeEffect, 2200);

// ─────────────────────────────────────────────────
// 5. SCROLL REVEAL (Intersection Observer)
// ─────────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
  revealObserver.observe(el);
});

// ─────────────────────────────────────────────────
// 6. NAVBAR SCROLL EFFECT
// ─────────────────────────────────────────────────
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;

  if (currentScroll > 80) {
    navbar.classList.add('glass');
    navbar.style.borderBottom = '1px solid rgba(255,255,255,0.04)';
  } else {
    navbar.classList.remove('glass');
    navbar.style.borderBottom = 'none';
  }

  // Active nav link
  const sections = document.querySelectorAll('section[id]');
  sections.forEach(section => {
    const top = section.offsetTop - 150;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (currentScroll >= top && currentScroll < top + height) {
        link.classList.add('active', 'text-surface-100');
      } else {
        link.classList.remove('active', 'text-surface-100');
      }
    }
  });

  lastScroll = currentScroll;
});

// ─────────────────────────────────────────────────
// 7. MOBILE MENU
// ─────────────────────────────────────────────────
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('open');
  if (mobileMenu.style.maxHeight && mobileMenu.style.maxHeight !== '0px') {
    mobileMenu.style.maxHeight = '0px';
  } else {
    mobileMenu.style.maxHeight = mobileMenu.scrollHeight + 'px';
  }
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('open');
    mobileMenu.style.maxHeight = '0px';
  });
});

// ─────────────────────────────────────────────────
// 8. 3D TILT EFFECT ON PROJECT CARDS
// ─────────────────────────────────────────────────
const tiltCards = document.querySelectorAll('.tilt-card');

tiltCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / centerY * -5;
    const rotateY = (x - centerX) / centerX * 5;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  });
});

// ─────────────────────────────────────────────────
// 9. MAGNETIC BUTTON EFFECT
// ─────────────────────────────────────────────────
const magneticBtns = document.querySelectorAll('.magnetic-btn');

magneticBtns.forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0px, 0px)';
  });
});

// ─────────────────────────────────────────────────
// 10. SKILL RING ANIMATION
// ─────────────────────────────────────────────────
const skillRings = document.querySelectorAll('.skill-ring circle[data-target]');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const circle = entry.target.querySelector('circle[data-target]');
      if (circle) {
        const target = parseFloat(circle.getAttribute('data-target'));
        circle.style.strokeDashoffset = target;
      }
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-ring').forEach(ring => {
  skillObserver.observe(ring);
});

// ─────────────────────────────────────────────────
// 11. CONTACT FORM HANDLING
// ─────────────────────────────────────────────────
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');
const btnText = document.getElementById('btn-text');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  btnText.textContent = 'Sending...';

  // Simulate send
  setTimeout(() => {
    btnText.textContent = 'Sent!';
    formSuccess.classList.remove('hidden');
    contactForm.reset();

    setTimeout(() => {
      btnText.textContent = 'Send Message';
      formSuccess.classList.add('hidden');
    }, 3000);
  }, 1500);
});

// ─────────────────────────────────────────────────
// 12. SMOOTH SCROLL FOR ANCHOR LINKS
// ─────────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
