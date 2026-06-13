// Initialize AOS
AOS.init({
  duration: 1000,
  once: true,
  offset: 100,
});

const themeToggle = document.getElementById('themeToggle');

if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark-theme');
  themeToggle.querySelector('i').classList.replace('fa-moon', 'fa-sun');
}

themeToggle.addEventListener('click', (e) => {
  e.preventDefault();
  document.body.classList.toggle('dark-theme');
  const icon = themeToggle.querySelector('i');

  if (document.body.classList.contains('dark-theme')) {
    icon.classList.replace('fa-moon', 'fa-sun');
    localStorage.setItem('theme', 'dark');
  } else {
    icon.classList.replace('fa-sun', 'fa-moon');
    localStorage.setItem('theme', 'light');
  }
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');
mobileMenuBtn.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  const icon = mobileMenuBtn.querySelector('i');
  if (navMenu.classList.contains('active')) {
    icon.classList.remove('fa-bars');
    icon.classList.add('fa-times');
  } else {
    icon.classList.remove('fa-times');
    icon.classList.add('fa-bars');
  }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    mobileMenuBtn.querySelector('i').classList.remove('fa-times');
    mobileMenuBtn.querySelector('i').classList.add('fa-bars');
  });
});

// Header scroll effect
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // Back to top button
  const backToTop = document.querySelector('.back-to-top');
  if (window.scrollY > 300) {
    backToTop.classList.add('active');
  } else {
    backToTop.classList.remove('active');
  }
});

// Back to top
document.querySelector('.back-to-top').addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document
        .querySelector(`.nav-link[href*=${sectionId}]`)
        .classList.add('active');
    } else {
      document
        .querySelector(`.nav-link[href*=${sectionId}]`)
        .classList.remove('active');
    }
  });
});

// Project filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const filterValue = button.getAttribute('data-filter');

    projectCards.forEach((card) => {
      if (
        filterValue === 'all' ||
        card.getAttribute('data-category') === filterValue
      ) {
        card.style.display = 'block';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 10);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });
  });
});

// Animated counters
const counters = document.querySelectorAll('.stat-number');
const speed = 200;

const animateCounter = (counter) => {
  const target = +counter.getAttribute('data-count');
  const count = +counter.innerText.replace('+', '');
  const increment = Math.ceil(target / speed);

  if (count < target) {
    counter.innerText = count + increment + '+';
    setTimeout(() => animateCounter(counter), 1);
  } else {
    counter.innerText = target + '+';
  }
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        counters.forEach((counter) => {
          animateCounter(counter);
        });
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);

observer.observe(document.querySelector('.hero-stats'));

// Contact form submission
(function () {
  emailjs.init('jqy8lMA_-IrHi1v9u');
})();

document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const submitBtn = this.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;

  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  submitBtn.disabled = true;

  const templateParams = {
    name: document.getElementById('from_name').value,
    email: document.getElementById('user_email').value,
    phone: document.getElementById('phone').value,
    message: document.getElementById('message').value,
  };

  emailjs
    .send('service_87r1i8m', 'template_xx6a79l', templateParams)
    .then(() => {
      alert('Message sent successfully!');
      this.reset();
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    })
    .catch(() => {
      alert('Failed to send message. Please try again.');
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      this.reset();
    });
});

// Tech stack hover effect on code editor
const techTags = document.querySelectorAll('.tech-tag');
const codeEditor = document.querySelector('.editor-content');

techTags.forEach((tag) => {
  tag.addEventListener('mouseenter', function () {
    const tech = this.classList[1];
    updateCodeEditor(tech);
  });
});

function updateCodeEditor(tech) {
  let code = '';

  switch (tech) {
    case 'photoshop':
      code = `
                        <div class="editor-line"><span class="code-comment">// Photoshop - Layer Structure</span></div>
                        <div class="editor-line"><span class="code-keyword">- Background</span></div>
                        <div class="editor-line"><span class="code-keyword">- Logo Design</span></div>
                        <div class="editor-line">&nbsp;&nbsp;<span class="code-variable">- Shape Layer 1</span></div>
                        <div class="editor-line">&nbsp;&nbsp;<span class="code-variable">- Text Layer</span></div>
                        <div class="editor-line">&nbsp;&nbsp;<span class="code-variable">- Effects</span></div>
                        <div class="editor-line"><span class="code-keyword">- Color Adjustments</span></div>
                    `;
      break;

    case 'illustrator':
      code = `
                        <div class="editor-line"><span class="code-comment">// Illustrator - Vector Design</span></div>
                        <div class="editor-line"><span class="code-keyword">Artboard:</span> <span class="code-string">Logo Design</span></div>
                        <div class="editor-line"><span class="code-keyword">Layers:</span></div>
                        <div class="editor-line">&nbsp;&nbsp;- <span class="code-variable">Background</span></div>
                        <div class="editor-line">&nbsp;&nbsp;- <span class="code-variable">Shapes</span></div>
                        <div class="editor-line">&nbsp;&nbsp;- <span class="code-variable">Typography</span></div>
                        <div class="editor-line"><span class="code-keyword">Effects:</span> Drop Shadow, Gradient</div>
            `;
      break;
  }

  if (code) {
    codeEditor.innerHTML = code;
    codeEditor.style.animation = 'none';
    setTimeout(() => {
      codeEditor.style.animation = 'typing 0.5s steps(40, end)';
    }, 10);
  }
}
