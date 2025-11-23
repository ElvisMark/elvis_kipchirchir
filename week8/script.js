// script.js
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('.menu-btn');
  const mobileMenu = document.querySelector('.mobile-menu');
  const darkToggle = document.getElementById('darkToggle');
  const body = document.body;
  const heroImg = document.querySelector('.hero-peak img');

  // Mobile menu toggle
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      if (mobileMenu.style.display === 'flex') {
        mobileMenu.style.display = 'none';
      } else {
        mobileMenu.style.display = 'flex';
      }
    });
  }

  // Dark mode persistence
  const saved = localStorage.getItem('ffc-theme');
  if (saved === 'dark') body.classList.add('dark');
  if (darkToggle) darkToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    const mode = body.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem('ffc-theme', mode);
    darkToggle.textContent = mode === 'dark' ? '☀️' : '🌙';
  });

  // IntersectionObserver for reveal
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, {threshold: 0.12});

  document.querySelectorAll('.fade-in').forEach(el => io.observe(el));

  // Parallax hero
  window.addEventListener('scroll', () => {
    if (!heroImg) return;
    const rect = heroImg.getBoundingClientRect();
    const winH = window.innerHeight;
    const pct = Math.max(0, Math.min(1, 1 - (rect.top / (winH + rect.height))));
    const translate = (pct - 0.5) * 20;
    heroImg.style.transform = `translateY(${translate}px) scale(1.02)`;
  });

  // Membership form save to localStorage (mock)
  const memberForm = document.getElementById('memberForm');
  if (memberForm) {
    memberForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('mname').value.trim();
      const email = document.getElementById('memail').value.trim();
      const plan = document.getElementById('mplan').value;
      if (!name || !email) { alert('Please enter name and email'); return; }
      const signups = JSON.parse(localStorage.getItem('ffc-signups') || '[]');
      signups.push({ name, email, plan, date: new Date().toISOString() });
      localStorage.setItem('ffc-signups', JSON.stringify(signups));
      alert('Thanks ' + name + '! Membership request saved locally.');
      memberForm.reset();
    });
  }
});
