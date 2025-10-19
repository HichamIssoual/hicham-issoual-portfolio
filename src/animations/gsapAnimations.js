import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Loading screen animation
export const loadingAnimation = () => {
  const loadingLogo = document.querySelector('.loading-logo');
  const loadingScreen = document.querySelector('.loading-screen');
  
  if (!loadingLogo || !loadingScreen) return;
  
  const tl = gsap.timeline();
  
  tl.to(loadingLogo, {
    rotation: 360,
    duration: 1,
    ease: 'power2.inOut',
  })
  .to(loadingScreen, {
    opacity: 0,
    duration: 0.5,
    ease: 'power2.inOut',
    onComplete: () => {
      loadingScreen.style.display = 'none';
    }
  });
};

// Intro animations
export const introAnimations = () => {
  const heroName = document.querySelector('.hero-name');
  const heroTagline = document.querySelector('.hero-tagline');
  const heroDescription = document.querySelector('.hero-description');
  
  if (!heroName || !heroTagline || !heroDescription) return;
  
  const tl = gsap.timeline();
  
  // Name and tagline reveal
  tl.from(heroName, {
    y: 50,
    opacity: 1,
    duration: 1,
    ease: 'power3.out',
  })
  .from(heroTagline, {
    y: 30,
    opacity: 1,
    duration: 0.8,
    ease: 'power3.out',
  }, '-=0.5')
  .from(heroDescription, {
    y: 30,
    opacity: 1,
    duration: 0.8,
    ease: 'power3.out',
  }, '-=0.3');
};

// Section fade-in animations
export const sectionAnimations = () => {
  gsap.utils.toArray('.section').forEach((section, index) => {
    gsap.from(section, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      },
    });
  });
};

// Navbar animations
export const navbarAnimations = () => {
  const navbar = document.querySelector('.navbar');
  
  if (!navbar) return;
  
  ScrollTrigger.create({
    start: 'top -80',
    end: 99999,
    toggleClass: { className: 'navbar-scrolled', targets: navbar }
  });
};

// Skills progress animations
export const skillsAnimations = () => {
  gsap.utils.toArray('.skill-bar').forEach((bar) => {
    const progress = bar.querySelector('.skill-progress');
    if (!progress) return;

    // Material UI LinearProgress renders an inner div with class .MuiLinearProgress-bar
    const innerBar = progress.querySelector('.MuiLinearProgress-bar') || progress;
    const percentage = progress.dataset.percentage || 0;

    gsap.fromTo(
      innerBar,
      { width: '0%' },
      {
        width: `${percentage}%`,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: bar,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });
};

// Project card animations
export const projectAnimations = () => {
  gsap.utils.toArray('.project-card').forEach((card, index) => {
    gsap.from(card, {
      y: 50,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out',
      delay: index * 0.1,
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    });
  });
};

// Contact card hover animations
export const contactCardAnimations = () => {
  gsap.utils.toArray('.contact-card').forEach((card) => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, {
        scale: 1.05,
        rotationY: 5,
        duration: 0.3,
        ease: 'power2.out',
      });
    });
    
    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        scale: 1,
        rotationY: 0,
        duration: 0.3,
        ease: 'power2.out',
      });
    });
  });
};

// Scroll to top button animation
export const scrollToTopAnimation = () => {
  const button = document.querySelector('.scroll-to-top');
  
  if (!button) return;
  
  ScrollTrigger.create({
    start: 'top -100',
    end: 99999,
    onEnter: () => gsap.to(button, { opacity: 1, scale: 1, duration: 0.3 }),
    onLeaveBack: () => gsap.to(button, { opacity: 0, scale: 0.8, duration: 0.3 }),
  });
};

// Mouse cursor effects
export const cursorEffects = () => {
  const cursor = document.querySelector('.cursor-glow');
  
  if (!cursor) return;
  
  document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
      x: e.clientX - 10,
      y: e.clientY - 10,
      duration: 0.1,
      ease: 'power2.out',
    });
  });
  
  // Scale cursor on hover over interactive elements
  gsap.utils.toArray('a, button, .project-card, .contact-card').forEach((element) => {
    element.addEventListener('mouseenter', () => {
      gsap.to(cursor, { scale: 1.5, duration: 0.2 });
    });
    
    element.addEventListener('mouseleave', () => {
      gsap.to(cursor, { scale: 1, duration: 0.2 });
    });
  });
};

// Scroll progress bar
export const scrollProgressBar = () => {
  const progressBar = document.querySelector('.scroll-progress');
  
  if (!progressBar) return;
  
  ScrollTrigger.create({
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      gsap.to(progressBar, {
        width: `${self.progress * 100}%`,
        duration: 0.1,
        ease: 'none',
      });
    },
  });
};

// Initialize all animations
export const initAnimations = () => {
  loadingAnimation();
  
  // Wait for loading to complete, then start other animations
  setTimeout(() => {
    introAnimations();
    sectionAnimations();
    navbarAnimations();
    skillsAnimations();
    projectAnimations();
    contactCardAnimations();
    scrollToTopAnimation();
    cursorEffects();
    scrollProgressBar();
  }, 1500);
};
