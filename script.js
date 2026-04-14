// script.js - navigasi mobile, smooth scroll, reveal on scroll, dan form demo
document.addEventListener('DOMContentLoaded', function () {
  // Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile nav toggle
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('show');
    navToggle.classList.toggle('open');
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // close nav on mobile
        nav.classList.remove('show');
      }
    });
  });

  // Reveal on scroll using IntersectionObserver
  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // optional: unobserve for performance
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(r => obs.observe(r));

  // Simple form demo: validate and show a toast
  const contactForm = document.getElementById('contactForm');
  const sendBtn = document.getElementById('sendBtn');
  sendBtn.addEventListener('click', () => {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if (!name || !email || !message) {
      showToast('Mohon isi semua kolom.');
      return;
    }
    // Here you would normally send data to a server
    showToast('Pesan terkirim (demo). Terima kasih!');
    contactForm.reset();
  });

  // Toast helper
  function showToast(text) {
    let t = document.createElement('div');
    t.className = 'toast';
    t.textContent = text;
    Object.assign(t.style, {
      position:'fixed',right:'20px',bottom:'20px',background:'#0b1220',color:'#e6eef8',padding:'12px 16px',
      borderRadius:'10px',boxShadow:'0 10px 30px rgba(2,6,23,0.6)',zIndex:9999
    });
    document.body.appendChild(t);
    setTimeout(()=> t.style.opacity = '0', 2200);
    setTimeout(()=> t.remove(), 2600);
  }
});