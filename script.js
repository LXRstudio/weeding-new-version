/* ============================================================
   Floral Garden — Romantic Botanical Wedding Invitation
   GSAP 3.12.5 · ScrollTrigger · Lenis 1.1.13
   Animation Philosophy: LUXURY MOTION — slow, smooth, elegant
   ============================================================ */

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------
     Color Palette
     ---------------------------------------------------------- */
  const petalColors = [
    'linear-gradient(160deg, #C8B8E8, #A695C7)',   // lavender
    'linear-gradient(160deg, #D4CEBC, #8B6F5A)',   // warm beige → brown
    'linear-gradient(160deg, #B8CFA8, #7A8B68)',   // soft green → olive
    'linear-gradient(160deg, #E8DCCB, #C8B8E8)',   // beige → lavender
  ];

  /* Helper — pick a random item from an array */
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  /* Helper — random float between min and max */
  const rand = (min, max) => Math.random() * (max - min) + min;


  /* ==========================================================
     0 · AMBIENT FALLING PETALS
     Gentle, continuously spawning petals in #petalsField.
     Small, translucent, slow — like real petals drifting.
     ========================================================== */

  const petalsField = document.getElementById('petalsField');

  function spawnAmbientPetal() {
    if (!petalsField) return;

    const petal = document.createElement('div');
    const size = rand(8, 14);

    Object.assign(petal.style, {
      position: 'fixed',
      width: `${size}px`,
      height: `${size}px`,
      background: pick(petalColors),
      borderRadius: '50% 50% 50% 0',
      pointerEvents: 'none',
      opacity: '0',
      top: '-20px',
      left: `${rand(0, 100)}vw`,
      zIndex: '1',
    });

    petalsField.appendChild(petal);

    const duration = rand(10, 18);
    const swayX = rand(-60, 60);
    const rotation = rand(-180, 180);

    gsap.to(petal, {
      y: `${window.innerHeight + 40}px`,
      x: swayX,
      rotation,
      opacity: rand(0.25, 0.6),
      duration: duration * 0.3,
      ease: 'power1.out',
    });

    gsap.to(petal, {
      y: `${window.innerHeight + 40}px`,
      x: swayX * 1.4,
      rotation: rotation * 1.5,
      duration,
      ease: 'none',
      onComplete: () => petal.remove(),
    });

    gsap.to(petal, {
      opacity: 0,
      duration: duration * 0.35,
      delay: duration * 0.65,
      ease: 'power1.in',
    });
  }

  /* Pre-spawn a few petals so the scene isn't empty on load */
  for (let i = 0; i < 4; i++) {
    setTimeout(() => spawnAmbientPetal(), i * 220);
  }

  /* Continuous gentle rain of petals */
  setInterval(spawnAmbientPetal, 900);


  /* ==========================================================
     1 · PETAL BURST HELPER
     Spawns a burst of petals inside a given container.
     Used for bloom interaction and closing section.
     ========================================================== */

  function spawnPetalBurst(container, count = 12) {
    if (!container) return;

    for (let i = 0; i < count; i++) {
      const petal = document.createElement('div');
      const size = rand(7, 13);

      Object.assign(petal.style, {
        position: 'absolute',
        width: `${size}px`,
        height: `${size}px`,
        background: pick(petalColors),
        borderRadius: '50% 50% 50% 0',
        pointerEvents: 'none',
        opacity: '0',
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: '2',
      });

      container.appendChild(petal);

      const angle = rand(0, Math.PI * 2);
      const dist = rand(60, 180);
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist + rand(30, 90);   // gravity bias

      gsap.to(petal, {
        x: dx,
        y: dy,
        rotation: rand(-200, 200),
        opacity: rand(0.35, 0.65),
        scale: rand(0.8, 1.3),
        duration: rand(1.4, 2.6),
        ease: 'power2.out',
      });

      gsap.to(petal, {
        opacity: 0,
        duration: 1,
        delay: rand(1.6, 2.8),
        ease: 'power1.in',
        onComplete: () => petal.remove(),
      });
    }
  }


  /* ==========================================================
     2 · PETAL CURSOR TRAIL (desktop only)
     A delicate trail of tiny petals following the cursor.
     ========================================================== */

  const petalCursor = document.getElementById('petalCursor');
  const isDesktop = window.matchMedia('(pointer: fine)').matches;

  if (isDesktop && petalCursor) {
    let mouseX = 0;
    let mouseY = 0;

    /* Smooth cursor follow */
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      gsap.to(petalCursor, {
        x: mouseX,
        y: mouseY,
        duration: 0.45,
        ease: 'power2.out',
      });
    });

    /* Trail particle colors (lavender / olive subset) */
    const trailColors = [
      'linear-gradient(160deg, #C8B8E8, #A695C7)',
      'linear-gradient(160deg, #B8CFA8, #7A8B68)',
    ];

    /* Spawn trail particles at interval */
    setInterval(() => {
      /* Only spawn if the mouse has actually moved onto the page */
      if (mouseX === 0 && mouseY === 0) return;

      const dot = document.createElement('div');
      const size = rand(4, 7);

      Object.assign(dot.style, {
        position: 'fixed',
        width: `${size}px`,
        height: `${size}px`,
        background: pick(trailColors),
        borderRadius: '50% 50% 50% 0',
        pointerEvents: 'none',
        opacity: '0.4',
        left: `${mouseX + rand(-6, 6)}px`,
        top: `${mouseY + rand(-6, 6)}px`,
        zIndex: '9999',
      });

      document.body.appendChild(dot);

      gsap.to(dot, {
        y: rand(18, 40),
        x: rand(-14, 14),
        rotation: rand(-90, 90),
        opacity: 0,
        scale: 0.3,
        duration: 1.3,
        ease: 'power1.out',
        onComplete: () => dot.remove(),
      });
    }, 120);
  }


  /* ==========================================================
     3 · LENIS SMOOTH SCROLL
     Ultra-smooth, luxurious scroll feel.
     Starts paused — activated after bloom intro completes.
     ========================================================== */

  const lenis = new Lenis({
    lerp: 0.08,
    smoothWheel: true,
  });

  /* Pause immediately — will resume after bloom intro */
  lenis.stop();

  /* Bind Lenis to GSAP's ticker for perfect sync */
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  /* Keep ScrollTrigger in sync with Lenis */
  lenis.on('scroll', ScrollTrigger.update);


  /* ==========================================================
     4 · BLOOM INTRO INTERACTION
     A cinematic flower-bloom gateway into the site.
     ========================================================== */

  const bloomScreen = document.getElementById('bloomScreen');
  const bloomGate = document.getElementById('bloomGate');
  const bloomCard = document.getElementById('bloomCard');
  const bloomHint = document.getElementById('bloomHint');
  const mainSite = document.getElementById('mainSite');
  const petalLeaves = document.querySelectorAll('.petal-leaf');

  /* Gentle idle sway on the bloom flower */
  if (bloomGate) {
    gsap.to(bloomGate, {
      rotation: 3,
      scale: 1.03,
      duration: 2.8,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });
  }

  /* Bloom hint subtle pulse */
  if (bloomHint) {
    gsap.to(bloomHint, {
      opacity: 0.5,
      duration: 1.8,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });
  }

  /* Click to bloom — the cinematic entrance */
  if (bloomGate) {
    bloomGate.addEventListener('click', () => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          /* Start smooth scrolling */
          lenis.start();

          /* Initialize all scroll-triggered reveal animations */
          initRevealAnimations();

          /* Give ScrollTrigger a moment to recalculate */
          setTimeout(() => ScrollTrigger.refresh(), 100);
        },
      });

      /* a. Fade out hint text */
      tl.to(bloomHint, {
        opacity: 0,
        y: 8,
        duration: 0.4,
        ease: 'power2.out',
      });

      /* b. Petals bloom outward */
      tl.to(petalLeaves, {
        scale: 1.5,
        opacity: 0.9,
        duration: 1.2,
        stagger: {
          each: 0.06,
          from: 'center',
        },
        ease: 'power3.out',
      }, '-=0.1');

      /* c. Card fades in at center */
      if (bloomCard) {
        tl.fromTo(bloomCard, {
          opacity: 0,
          scale: 0.4,
          filter: 'blur(10px)',
        }, {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          duration: 1,
          ease: 'power2.out',
        }, '-=0.6');
      }

      /* d. Petals drift further and fade */
      tl.to(petalLeaves, {
        scale: 2.2,
        opacity: 0,
        duration: 1.4,
        ease: 'power2.inOut',
      }, '-=0.3');

      /* e. Card rises and fades */
      if (bloomCard) {
        tl.to(bloomCard, {
          opacity: 0,
          y: -40,
          scale: 1.06,
          filter: 'blur(6px)',
          duration: 1,
          ease: 'power2.in',
        }, '-=0.8');
      }

      /* f. Bloom screen fades out */
      tl.to(bloomScreen, {
        opacity: 0,
        duration: 1.2,
        ease: 'power2.inOut',
        onComplete: () => {
          if (bloomScreen) bloomScreen.style.display = 'none';
        },
      }, '-=0.5');

      /* g. Main site fades in */
      if (mainSite) {
        tl.fromTo(mainSite, {
          opacity: 0,
          y: 20,
        }, {
          opacity: 1,
          y: 0,
          duration: 1.4,
          ease: 'power2.out',
        }, '-=0.8');
      }
    });
  }


  /* ==========================================================
     5 · SCROLL REVEAL ANIMATIONS
     Elegant fade-blur reveals triggered on scroll.
     ========================================================== */

  function initRevealAnimations() {

    /* ---- General [data-reveal] elements ---- */
    const revealEls = document.querySelectorAll('[data-reveal]');

    revealEls.forEach((el) => {
      /* Skip hero content — those get special staggered treatment */
      if (el.closest('.hero-content')) return;

      gsap.fromTo(el, {
        opacity: 0,
        y: 30,
        filter: 'blur(8px)',
      }, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    });

    /* ---- Hero content — staggered blur reveal ---- */
    const heroReveals = document.querySelectorAll('.hero-content [data-reveal]');

    if (heroReveals.length) {
      gsap.fromTo(heroReveals, {
        opacity: 0,
        y: 30,
        filter: 'blur(8px)',
      }, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1.2,
        ease: 'power2.out',
        stagger: 0.15,
        delay: 0.2,
        scrollTrigger: {
          trigger: '.hero-content',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    }

    /* ---- Vine path drawing (story section) ---- */
    const vinePath = document.getElementById('vinePath');
    const timeline = document.getElementById('timeline');

    if (vinePath && timeline) {
      const pathLength = vinePath.getTotalLength();

      gsap.set(vinePath, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
      });

      gsap.to(vinePath, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: timeline,
          start: 'top 75%',
          end: 'bottom 55%',
          scrub: true,
        },
      });
    }

    /* ---- Soft parallax on hero glow ---- */
    const heroGlow = document.querySelector('.hero-bloom-glow');

    if (heroGlow) {
      gsap.to(heroGlow, {
        yPercent: 12,
        scale: 1.05,
        ease: 'none',
        scrollTrigger: {
          trigger: heroGlow,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
  }


  /* ==========================================================
     6 · COUNTDOWN TIMER
     Elegant numeric countdown to the wedding day.
     ========================================================== */

  const weddingDate = new Date('2026-08-15T19:00:00+03:00');

  const cdDays    = document.getElementById('cd-days');
  const cdHours   = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');

  /* Store previous values so we only animate on change */
  let prev = { d: null, h: null, m: null, s: null };

  function animateDigit(el, value) {
    if (!el) return;
    gsap.fromTo(el, {
      y: -8,
      opacity: 0,
      scale: 0.9,
    }, {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 0.5,
      ease: 'power2.out',
      onStart: () => {
        el.textContent = String(value).padStart(2, '0');
      },
    });
  }

  function updateCountdown() {
    const now = new Date();
    let diff = weddingDate - now;

    if (diff < 0) diff = 0;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    if (d !== prev.d) { animateDigit(cdDays, d);    prev.d = d; }
    if (h !== prev.h) { animateDigit(cdHours, h);   prev.h = h; }
    if (m !== prev.m) { animateDigit(cdMinutes, m); prev.m = m; }
    if (s !== prev.s) { animateDigit(cdSeconds, s); prev.s = s; }
  }

  /* Initial render + tick every second */
  updateCountdown();
  setInterval(updateCountdown, 1000);


  /* ==========================================================
     7 · CLOSING SECTION PETAL BURST
     A celebratory petal shower when the closing section
     scrolls into view. Fires once.
     ========================================================== */

  const closing = document.getElementById('closing');
  const closingPetals = document.getElementById('closingPetals');

  if (closing && closingPetals) {
    ScrollTrigger.create({
      trigger: closing,
      start: 'top 60%',
      once: true,
      onEnter: () => spawnPetalBurst(closingPetals, 20),
    });
  }


  /* ==========================================================
     8 · SCROLL PROGRESS BAR
     A thin bar at the top that fills as you scroll down.
     ========================================================== */

  const progressBar = document.getElementById('scrollProgressBar');

  if (progressBar) {
    gsap.to(progressBar, {
      width: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
      },
    });
  }

});
