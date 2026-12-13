    const revealItems = document.querySelectorAll('.reveal');
    const navLinks = document.querySelectorAll('.nav-link');
    const trackedSections = document.querySelectorAll('section[id], header[id]');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => observer.observe(item));

    function activarNav() {
      let current = '';

      trackedSections.forEach((section) => {
        const sectionTop = section.offsetTop - 180;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
          link.classList.add('active');
        }
      });
    }

    activarNav();
    window.addEventListener('scroll', activarNav, { passive: true });

    const navToggle = document.getElementById('navToggle');
    const navDrawer = document.getElementById('navDrawer');
    const navBackdrop = document.getElementById('navBackdrop');
    const navOpenLabel = navToggle ? navToggle.getAttribute('aria-label') : '';
    const navCloseLabel = document.documentElement.lang.toLowerCase().startsWith('es')
      ? 'Cerrar menú'
      : 'Close menu';

    function setNavOpen(isOpen) {
      document.body.classList.toggle('nav-open', isOpen);

      if (navToggle) {
        navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        navToggle.setAttribute('aria-label', isOpen ? navCloseLabel : navOpenLabel);
      }

      if (isOpen && navDrawer) {
        const firstFocusable = navDrawer.querySelector('a, button');
        if (firstFocusable) firstFocusable.focus({ preventScroll: true });
      }
    }

    if (navToggle && navDrawer && navBackdrop) {
      navToggle.addEventListener('click', () => {
        setNavOpen(!document.body.classList.contains('nav-open'));
      });

      navBackdrop.addEventListener('click', () => setNavOpen(false));

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setNavOpen(false);
      });

      navDrawer.addEventListener('click', (e) => {
        const link = e.target.closest('a');
        if (!link) return;

        const href = link.getAttribute('href') || '';
        if (href.startsWith('#')) setNavOpen(false);
      });
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const heroCard = document.querySelector('.hero-card');

    if (heroCard && !reduceMotion) {
      heroCard.addEventListener('mousemove', (e) => {
        const rect = heroCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateY = ((x / rect.width) - 0.5) * 6;
        const rotateX = ((y / rect.height) - 0.5) * -6;
        heroCard.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });

      heroCard.addEventListener('mouseleave', () => {
        heroCard.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
      });
    }

    const chipElements = document.querySelectorAll('.floating-chip');
    const chips = [];

    const PHYSICS = {
      restitution: 0.92,
      wallRestitution: 0.86,
      airFriction: 0.996,
      stopThreshold: 0.015,
      maxSpeed: 42
    };

    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

    function getChipBounds(el) {
      const w = el.offsetWidth;
      const h = el.offsetHeight;

      const isMobile = window.matchMedia('(max-width: 720px)').matches;
      const vv = window.visualViewport;

      if (isMobile && vv) {
        const minX = vv.offsetLeft;
        const minY = vv.offsetTop;
        const maxX = vv.offsetLeft + vv.width - w;
        const maxY = vv.offsetTop + vv.height - h;
        return {
          minX,
          minY,
          maxX: Math.max(minX, maxX),
          maxY: Math.max(minY, maxY)
        };
      }

      return {
        minX: 0,
        minY: 0,
        maxX: Math.max(0, window.innerWidth - w),
        maxY: Math.max(0, window.innerHeight - h)
      };
    }

    function renderChip(chip) {
      chip.el.style.left = `${chip.x}px`;
      chip.el.style.top = `${chip.y}px`;
      chip.el.style.transform =
        `perspective(1000px) rotateX(${chip.tiltX}deg) rotateY(${chip.tiltY}deg)`;
    }

    function syncChipInitialPosition(chip) {
      const rect = chip.el.getBoundingClientRect();
      chip.x = rect.left;
      chip.y = rect.top;
      renderChip(chip);
    }

    chipElements.forEach((el) => {
      const chip = {
        el,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        ax: 0,
        ay: 0,
        mass: 1,
        dragging: false,
        pointerId: null,
        dragOffsetX: 0,
        dragOffsetY: 0,
        lastPointerX: 0,
        lastPointerY: 0,
        lastPointerTime: 0,
        tiltX: 0,
        tiltY: 0
      };

      chips.push(chip);

      setTimeout(() => syncChipInitialPosition(chip), 50);

      el.addEventListener('pointerdown', (e) => {
        chip.dragging = true;
        chip.pointerId = e.pointerId;
        el.setPointerCapture(e.pointerId);
        el.classList.add('dragging');

        const rect = el.getBoundingClientRect();
        chip.x = rect.left;
        chip.y = rect.top;

        chip.dragOffsetX = e.clientX - chip.x;
        chip.dragOffsetY = e.clientY - chip.y;
        chip.lastPointerX = e.clientX;
        chip.lastPointerY = e.clientY;
        chip.lastPointerTime = performance.now();

        chip.vx = 0;
        chip.vy = 0;

        renderChip(chip);
      });

      el.addEventListener('pointermove', (e) => {
        if (!chip.dragging) return;

        const now = performance.now();
        const dt = Math.max((now - chip.lastPointerTime) / 1000, 0.001);

        const bounds = getChipBounds(el);

        const newX = clamp(e.clientX - chip.dragOffsetX, bounds.minX, bounds.maxX);
        const newY = clamp(e.clientY - chip.dragOffsetY, bounds.minY, bounds.maxY);

        chip.vx = (newX - chip.x) / dt;
        chip.vy = (newY - chip.y) / dt;

        chip.x = newX;
        chip.y = newY;

        chip.tiltY = clamp(chip.vx * 0.05, -18, 18);
        chip.tiltX = clamp(-chip.vy * 0.05, -18, 18);

        chip.lastPointerX = e.clientX;
        chip.lastPointerY = e.clientY;
        chip.lastPointerTime = now;

        renderChip(chip);
      });

      const endDrag = () => {
        if (!chip.dragging) return;
        chip.dragging = false;
        chip.pointerId = null;
        el.classList.remove('dragging');

        chip.vx = clamp(chip.vx, -PHYSICS.maxSpeed * 60, PHYSICS.maxSpeed * 60);
        chip.vy = clamp(chip.vy, -PHYSICS.maxSpeed * 60, PHYSICS.maxSpeed * 60);
      };

      el.addEventListener('pointerup', endDrag);
      el.addEventListener('pointercancel', endDrag);
    });

    function resolveWallCollision(chip) {
      const bounds = getChipBounds(chip.el);

      if (chip.x < bounds.minX) {
        chip.x = bounds.minX;
        if (chip.vx < 0) chip.vx *= -PHYSICS.wallRestitution;
      } else if (chip.x > bounds.maxX) {
        chip.x = bounds.maxX;
        if (chip.vx > 0) chip.vx *= -PHYSICS.wallRestitution;
      }

      if (chip.y < bounds.minY) {
        chip.y = bounds.minY;
        if (chip.vy < 0) chip.vy *= -PHYSICS.wallRestitution;
      } else if (chip.y > bounds.maxY) {
        chip.y = bounds.maxY;
        if (chip.vy > 0) chip.vy *= -PHYSICS.wallRestitution;
      }
    }

    function resolveChipCollision(a, b) {
      const ar = a.el.offsetWidth / 2;
      const br = b.el.offsetWidth / 2;

      const acx = a.x + ar;
      const acy = a.y + ar;
      const bcx = b.x + br;
      const bcy = b.y + br;

      let dx = bcx - acx;
      let dy = bcy - acy;
      let dist = Math.hypot(dx, dy);

      const minDist = ar + br;

      if (dist === 0) {
        dx = 0.01;
        dy = 0.01;
        dist = Math.hypot(dx, dy);
      }

      if (dist >= minDist) return;

      const nx = dx / dist;
      const ny = dy / dist;
      const overlap = minDist - dist;

      const totalMass = a.mass + b.mass;
      const aMove = overlap * (b.mass / totalMass);
      const bMove = overlap * (a.mass / totalMass);

      if (!a.dragging) {
        a.x -= nx * aMove;
        a.y -= ny * aMove;
      }
      if (!b.dragging) {
        b.x += nx * bMove;
        b.y += ny * bMove;
      }

      const rvx = b.vx - a.vx;
      const rvy = b.vy - a.vy;
      const velAlongNormal = rvx * nx + rvy * ny;

      if (velAlongNormal > 0) return;

      const e = PHYSICS.restitution;
      const j = -(1 + e) * velAlongNormal / ((1 / a.mass) + (1 / b.mass));

      const impulseX = j * nx;
      const impulseY = j * ny;

      if (!a.dragging) {
        a.vx -= impulseX / a.mass;
        a.vy -= impulseY / a.mass;
      }
      if (!b.dragging) {
        b.vx += impulseX / b.mass;
        b.vy += impulseY / b.mass;
      }

      const tx = rvx - velAlongNormal * nx;
      const ty = rvy - velAlongNormal * ny;
      const tLen = Math.hypot(tx, ty);

      if (tLen > 0.0001) {
        const tnx = tx / tLen;
        const tny = ty / tLen;

        const jt = -((rvx * tnx) + (rvy * tny)) / ((1 / a.mass) + (1 / b.mass));
        const frictionCoeff = 0.03;
        const frictionImpulse = clamp(jt, -j * frictionCoeff, j * frictionCoeff);

        if (!a.dragging) {
          a.vx -= (frictionImpulse * tnx) / a.mass;
          a.vy -= (frictionImpulse * tny) / a.mass;
        }
        if (!b.dragging) {
          b.vx += (frictionImpulse * tnx) / b.mass;
          b.vy += (frictionImpulse * tny) / b.mass;
        }
      }
    }

    let lastTime = performance.now();

    function physicsLoop(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.022);
      lastTime = now;

      for (const chip of chips) {
        if (chip.dragging) continue;

        chip.vx *= Math.pow(PHYSICS.airFriction, dt * 60);
        chip.vy *= Math.pow(PHYSICS.airFriction, dt * 60);

        chip.vx = clamp(chip.vx, -PHYSICS.maxSpeed * 60, PHYSICS.maxSpeed * 60);
        chip.vy = clamp(chip.vy, -PHYSICS.maxSpeed * 60, PHYSICS.maxSpeed * 60);

        chip.x += chip.vx * dt;
        chip.y += chip.vy * dt;

        resolveWallCollision(chip);
      }

      for (let pass = 0; pass < 3; pass++) {
        for (let i = 0; i < chips.length; i++) {
          for (let j = i + 1; j < chips.length; j++) {
            resolveChipCollision(chips[i], chips[j]);
          }
        }
      }

      for (const chip of chips) {
        if (!chip.dragging) {
          if (Math.abs(chip.vx) < PHYSICS.stopThreshold) chip.vx = 0;
          if (Math.abs(chip.vy) < PHYSICS.stopThreshold) chip.vy = 0;

          chip.tiltY = clamp(chip.vx * 0.05, -18, 18);
          chip.tiltX = clamp(-chip.vy * 0.05, -18, 18);
        }

        renderChip(chip);
      }

      requestAnimationFrame(physicsLoop);
    }

    requestAnimationFrame(physicsLoop);

    function clampChipsToViewport() {
      chips.forEach((chip) => {
        const bounds = getChipBounds(chip.el);
        chip.x = clamp(chip.x, bounds.minX, bounds.maxX);
        chip.y = clamp(chip.y, bounds.minY, bounds.maxY);
        renderChip(chip);
      });
    }

    window.addEventListener('resize', () => {
      clampChipsToViewport();
    });

    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', clampChipsToViewport);
      window.visualViewport.addEventListener('scroll', clampChipsToViewport);
    }

