document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // 2. Theme Toggle with localStorage & System Preference
  const themeToggle = document.getElementById('theme-toggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  
  const applyTheme = (isDark) => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  };

  const initTheme = () => {
    const saved = localStorage.getItem('theme');
    if (saved) return applyTheme(saved === 'dark');
    applyTheme(prefersDark.matches);
  };
  initTheme();

  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    applyTheme(!isDark);
  });

  prefersDark.addEventListener('change', e => {
    if (!localStorage.getItem('theme')) applyTheme(e.matches);
  });

  // 3. Typing Effect
  const typingText = document.getElementById('typing-text');
  const phrases = ['Full-Stack Developer', 'Problem Solver', 'Open Source Enthusiast', 'Software Engineering Student'];
  let phraseIndex = 0, charIndex = 0, isDeleting = false;

  const type = () => {
    const current = phrases[phraseIndex];
    typingText.textContent = isDeleting ? current.substring(0, charIndex--) : current.substring(0, charIndex++);
    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === current.length + 1) {
      speed = 2000; isDeleting = true;
    } else if (isDeleting && charIndex < 0) {
      isDeleting = false; phraseIndex = (phraseIndex + 1) % phrases.length;
      speed = 500;
    }
    setTimeout(type, speed);
  };
  type();

  // 4. Scroll Progress & Back to Top
  const progressBar = document.querySelector('.scroll-progress');
  const backToTop = document.getElementById('back-to-top');
  
  window.addEventListener('scroll', () => {
    const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = `${scrolled}%`;
    backToTop.classList.toggle('visible', window.scrollY > 400);
  });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // 5. Navbar Scroll Effect
  const navbar = document.querySelector('.navbar');
  const handleNavScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 50);
  handleNavScroll();
  window.addEventListener('scroll', handleNavScroll);

  // 6. Intersection Observer for Fade-ins
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // observer.unobserve(entry.target); // Uncomment if you want it to run only once
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // 7. Project Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.hidden = !match;
        if (match) {
          card.style.opacity = '0';
          requestAnimationFrame(() => {
            card.style.transition = 'opacity 0.3s ease';
            card.style.opacity = '1';
          });
        }
      });
    });
  });

  // 8. Contact Form Validation
  const form = document.getElementById('contact-form');
  const statusMsg = document.getElementById('form-status');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;
    
    const fields = form.querySelectorAll('input, textarea');
    fields.forEach(field => {
      const group = field.parentElement;
      if (!field.value.trim() || (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value))) {
        group.classList.add('invalid');
        group.querySelector('.error-msg').textContent = field.type === 'email' ? 'Please enter a valid email.' : 'This field is required.';
        isValid = false;
      } else {
        group.classList.remove('invalid');
      }
    });

    if (isValid) {
      statusMsg.textContent = '✅ Message sent successfully! (Demo)';
      form.reset();
      setTimeout(() => statusMsg.textContent = '', 4000);
    }
  });

  // 9. Smooth Scroll with Offset
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
});