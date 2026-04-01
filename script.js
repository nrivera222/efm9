// =============================================
// script.js - Portfolio Noemy Rivera (Senior Level)
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  // ======================
  // SMOOTH SCROLLING
  // ======================
  function smoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        // Solo si no es un enlace externo
        if (link.getAttribute('target') !== '_blank') {
          e.preventDefault();
          
          const targetId = link.getAttribute('href').substring(1);
          const targetSection = document.getElementById(targetId);
          
          if (targetSection) {
            const navbarHeight = 80; // Altura aproximada de la navbar fija
            const targetPosition = targetSection.getBoundingClientRect().top + window.scrollY;
            
            window.scrollTo({
              top: targetPosition - navbarHeight,
              behavior: 'smooth'
            });
          }
        }
      });
    });
  }

  // ======================
  // NAVBAR SCROLL EFFECT
  // ======================
  function navbarScrollEffect() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        navbar.style.backdropFilter = 'blur(16px)';
      } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.85)';
      }
    });
  }

  // ======================
  // ACTIVE NAV LINK ON SCROLL
  // ======================
  function activeNavOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
      let current = '';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 150)) {
          current = section.getAttribute('id');
        }
      });
      
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    });
  }

  // ======================
  // PROJECT CARDS HOVER ANIMATION
  // ======================
  function enhanceProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach((card, index) => {
      // Añadir delay en la animación de entrada
      card.style.opacity = '0';
      card.style.transform = 'translateY(40px)';
      
      setTimeout(() => {
        card.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 300);
    });
  }

  // ======================
  // MOBILE MENU (Hamburguesa)
  // ======================
  function createMobileMenu() {
    const navContainer = document.querySelector('.nav-container');
    
    // Crear botón hamburguesa
    const hamburger = document.createElement('div');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = `
      <span></span>
      <span></span>
      <span></span>
    `;
    
    // Insertar antes del nav-cta
    const navCta = document.querySelector('.nav-cta');
    navContainer.insertBefore(hamburger, navCta);
    
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('mobile-active');
    });
    
    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('mobile-active');
      });
    });
  }

  // ======================
  // BACK TO TOP BUTTON
  // ======================
  function createBackToTop() {
    const backToTop = document.createElement('button');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(backToTop);
    
    window.addEventListener('scroll', () => {
      if (window.scrollY > 600) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });
    
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ======================
  // INITIALIZE ALL FUNCTIONS
  // ======================
  function init() {
    smoothScroll();
    navbarScrollEffect();
    activeNavOnScroll();
    enhanceProjectCards();
    createMobileMenu();
    createBackToTop();
    
    // Animación inicial del hero
    setTimeout(() => {
      document.querySelector('.hero-content').style.opacity = '1';
    }, 200);
  }

  // Ejecutar todo cuando el DOM esté cargado
  init();

});