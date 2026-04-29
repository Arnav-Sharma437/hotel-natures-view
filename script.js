document.addEventListener('DOMContentLoaded', () => {

  // --- THEME TOGGLE ---
  const themeToggles = document.querySelectorAll('.theme-toggle');
  const currentTheme = localStorage.getItem('theme') || 'dark';
  
  if (currentTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  }

  themeToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      let theme = document.documentElement.getAttribute('data-theme');
      if (theme === 'light') {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
      }
    });
  });

  // --- CUSTOM CURSOR ---
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorFollower = document.querySelector('.cursor-follower');
  
  if (cursorDot && cursorFollower) {
    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    const animateCursor = () => {
      // Smooth following for the follower
      followerX += (mouseX - followerX) * 0.15;
      followerY += (mouseY - followerY) * 0.15;
      
      // Instant following for the dot
      dotX = mouseX;
      dotY = mouseY;

      cursorDot.style.transform = `translate(${dotX}px, ${dotY}px)`;
      cursorFollower.style.transform = `translate(${followerX}px, ${followerY}px)`;

      requestAnimationFrame(animateCursor);
    };
    animateCursor();

    // Hover effects on links and buttons
    const hoverElements = document.querySelectorAll('a, button, .room-card, .gallery-item');
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  }

  // --- PAGE LOADER ---
  window.addEventListener('load', () => {
    const loader = document.querySelector('.page-loader');
    if (loader) {
      setTimeout(() => {
        loader.classList.add('fade-out');
      }, 1000);
    }
  });

  // --- NAVBAR SCROLL & SCROLL PROGRESS & BACK TO TOP ---
  const navbar = document.querySelector('.navbar');
  const scrollProgress = document.querySelector('.scroll-progress');
  const backToTop = document.querySelector('.back-to-top');

  if (navbar || scrollProgress || backToTop) {
    window.addEventListener('scroll', () => {
      // Navbar scrolled state
      if (navbar) {
        if (window.scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      }

      // Scroll Progress
      if (scrollProgress) {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollProgress.style.width = scrolled + "%";
      }

      // Back to Top
      if (backToTop) {
        if (window.scrollY > 400) {
          backToTop.classList.add('visible');
        } else {
          backToTop.classList.remove('visible');
        }
      }
    });
  }

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- CONTACT FORM SUBMISSION ---
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const inputs = contactForm.querySelectorAll('input, textarea');
      let isValid = true;
      
      inputs.forEach(input => {
        if (!input.value.trim() && input.required) {
          isValid = false;
          input.parentElement.classList.add('shake');
          setTimeout(() => input.parentElement.classList.remove('shake'), 500);
        }
      });
      
      if (isValid) {
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerText;
        submitBtn.innerText = 'Sending...';
        
        setTimeout(() => {
          submitBtn.innerText = '✓ Message Sent!';
          submitBtn.style.backgroundColor = '#4caf50';
          submitBtn.style.borderColor = '#4caf50';
          submitBtn.style.color = '#fff';
          contactForm.reset();
          
          setTimeout(() => {
            submitBtn.innerText = originalText;
            submitBtn.style.backgroundColor = '';
            submitBtn.style.borderColor = '';
            submitBtn.style.color = '';
          }, 2000);
        }, 1500);
      }
    });
  }

  // --- MOBILE MENU ---
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
    });
    
    // Close menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
      });
    });
  }

  // --- SCROLL REVEAL (Intersection Observer) ---
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- MAGNETIC BUTTONS ---
  const magnetics = document.querySelectorAll('.magnetic');
  magnetics.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Pull element towards mouse
      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = `translate(0px, 0px)`;
    });
  });

  // --- 3D ROOM CARD TILT ---
  const roomCards = document.querySelectorAll('.room-card');
  roomCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -10; // Max tilt 10deg
      const rotateY = ((x - centerX) / centerX) * 10;
      
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `rotateX(0deg) rotateY(0deg)`;
    });
  });

  // --- STAT COUNTER ANIMATION ---
  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length > 0) {
    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.getAttribute('data-target'));
          let count = 0;
          const duration = 2000; // 2 seconds
          const increment = target / (duration / 16); // 60fps
          
          const updateCount = () => {
            count += increment;
            if (count < target) {
              entry.target.innerText = Math.ceil(count);
              requestAnimationFrame(updateCount);
            } else {
              entry.target.innerText = target;
            }
          };
          
          if (!entry.target.classList.contains('counted')) {
            updateCount();
            entry.target.classList.add('counted');
          }
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => statObserver.observe(stat));
  }

  // --- LIGHTBOX FOR GALLERY ---
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  
  if (galleryItems.length > 0 && lightbox) {
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxBackdrop = document.querySelector('.lightbox-backdrop');

    // Make an array of images to navigate through
    let visibleItems = Array.from(galleryItems);
    let currentIndex = 0;

    const updateLightbox = (index) => {
      if (visibleItems.length === 0) return;
      
      const item = visibleItems[index];
      const imgNode = item.querySelector('.gallery-img');
      if (imgNode) {
        lightboxImg.src = imgNode.src || '';
        lightboxImg.alt = imgNode.alt || '';
      }
      if (lightboxCounter) {
        lightboxCounter.innerText = `${index + 1} / ${visibleItems.length}`;
      }
      currentIndex = index;
    };

    galleryItems.forEach((item) => {
      item.addEventListener('click', () => {
        // Re-evaluate visible items in case filters are active
        visibleItems = Array.from(document.querySelectorAll('.gallery-item')).filter(el => el.style.display !== 'none');
        currentIndex = visibleItems.indexOf(item);
        if(currentIndex === -1) currentIndex = 0;
        
        updateLightbox(currentIndex);
        lightbox.classList.add('active');
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove('active');
    };

    const nextImage = () => {
      if (visibleItems.length <= 1) return;
      currentIndex = (currentIndex + 1) % visibleItems.length;
      updateLightbox(currentIndex);
    };

    const prevImage = () => {
      if (visibleItems.length <= 1) return;
      currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
      updateLightbox(currentIndex);
    };

    if(lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if(lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
    if(lightboxNext) lightboxNext.addEventListener('click', nextImage);
    if(lightboxPrev) lightboxPrev.addEventListener('click', prevImage);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    });

    // Swipe navigation
    let touchStartX = 0;
    let touchEndX = 0;
    
    lightbox.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
    }, {passive: true});
    
    lightbox.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchEndX < touchStartX - 50) nextImage();
      if (touchEndX > touchStartX + 50) prevImage();
    }, {passive: true});
  }

  // --- GALLERY FILTERS ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  
  if (filterBtns.length > 0 && galleryItems.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        galleryItems.forEach(item => {
          if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // --- MENU TABS ---
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuContents = document.querySelectorAll('.menu-content');

  if (menuTabs.length > 0 && menuContents.length > 0) {
    const activeMenu = localStorage.getItem('activeMenuTab');
    if (activeMenu) {
      const targetTab = document.querySelector(`.menu-tab[data-target="${activeMenu}"]`);
      if (targetTab) {
        menuTabs.forEach(t => t.classList.remove('active'));
        menuContents.forEach(c => c.classList.remove('active'));
        targetTab.classList.add('active');
        document.getElementById(activeMenu).classList.add('active');
      }
    }

    menuTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-target');
        
        menuTabs.forEach(t => t.classList.remove('active'));
        menuContents.forEach(c => c.classList.remove('active'));
        
        tab.classList.add('active');
        document.getElementById(target).classList.add('active');
        
        localStorage.setItem('activeMenuTab', target);
      });
    });
  }

  // --- HERO PARTICLES (HTML5 Canvas) ---
  const canvas = document.getElementById('hero-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    
    // Set canvas dimensions
    const setCanvasDimensions = () => {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };
    
    setCanvasDimensions();
    window.addEventListener('resize', setCanvasDimensions);

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 100; // Start below canvas
        this.size = Math.random() * 2 + 1; // 1 to 3px
        this.speedY = Math.random() * -1 - 0.5; // Move up
        this.speedX = (Math.random() - 0.5) * 0.5; // Slight horizontal drift
        this.opacity = Math.random() * 0.5 + 0.1;
      }
      
      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        
        // Reset if it goes off top
        if (this.y < 0) {
          this.y = canvas.height;
          this.x = Math.random() * canvas.width;
        }
      }
      
      draw() {
        ctx.fillStyle = `rgba(201, 162, 89, ${this.opacity})`; // Gold color
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const initParticles = () => {
      particlesArray = [];
      const numberOfParticles = Math.floor((canvas.width * canvas.height) / 10000); // Responsive amount
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    };

    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }
      requestAnimationFrame(animateParticles);
    };

    initParticles();
    animateParticles();
  }

});
