
// ==========================================
// SARAN.DEV - COMPLETE PORTFOLIO SCRIPT
// 3D HOLOGRAPHIC PROJECT CAROUSEL
// Mouse Drag + Finger Swipe + Auto Rotation
// ==========================================


// 1. LOADER
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader")?.classList.add("hidden");
  }, 700);
});


// 2. MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.textContent = isOpen ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks?.classList.remove("open");

    if (menuToggle) {
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
});


// 3. TYPING ANIMATION
const typingElement = document.getElementById("typing");

const roles = [
  "Web Developer",
  "Frontend Developer",
  "MCA Student",
  "BCA Graduate"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  if (!typingElement) return;

  const role = roles[roleIndex];

  typingElement.textContent = role.substring(0, charIndex);

  if (!deleting && charIndex < role.length) {
    charIndex++;
    setTimeout(typeEffect, 95);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 45);
  } else {
    deleting = !deleting;

    if (!deleting) {
      roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typeEffect, deleting ? 1200 : 300);
  }
}

typeEffect();


// 4. SCROLL REVEAL
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});


// 5. FOOTER YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// 6. PURPLE PARTICLE ANIMATION
const canvas = document.getElementById("particles");
const ctx = canvas?.getContext("2d");

let particles = [];

function resizeCanvas() {
  if (!canvas || !ctx) return;

  const ratio = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;

  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.min(
    65,
    Math.floor(window.innerWidth / 18)
  );

  particles = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    size: Math.random() * 1.7 + 0.4,
    speed: Math.random() * 0.3 + 0.1,
    alpha: Math.random() * 0.45 + 0.12
  }));
}

function animateParticles() {
  if (!ctx || !canvas) return;

  ctx.clearRect(
    0,
    0,
    window.innerWidth,
    window.innerHeight
  );

  particles.forEach(particle => {
    particle.y -= particle.speed;

    if (particle.y < -3) {
      particle.y = window.innerHeight + 3;
      particle.x = Math.random() * window.innerWidth;
    }

    ctx.beginPath();

    ctx.arc(
      particle.x,
      particle.y,
      particle.size,
      0,
      Math.PI * 2
    );

    ctx.fillStyle = `rgba(192,132,252,${particle.alpha})`;
    ctx.fill();
  });

  requestAnimationFrame(animateParticles);
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
animateParticles();


// 7. CURSOR GLOW
const cursorGlow = document.querySelector(".cursor-glow");

if (
  cursorGlow &&
  window.matchMedia("(pointer:fine)").matches
) {
  window.addEventListener("mousemove", event => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });
}


// ==========================================
// 8. 3D HOLOGRAPHIC PROJECT CAROUSEL
// ==========================================

(() => {
  const stage = document.querySelector(".project-stage");

  const cards = [
    ...document.querySelectorAll(".holo-project-card")
  ];

  const dots = [
    ...document.querySelectorAll("#projectDots button")
  ];

  const prev = document.getElementById("projectPrev");
  const next = document.getElementById("projectNext");
  const counter = document.getElementById("projectCounter");

  if (!stage || cards.length === 0) return;

  let activeIndex = 0;
  let activePosition = 0;

  let autoTimer = null;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartPosition = 0;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;


  // RENDER 3D CARDS
  function renderCarousel() {
    const total = cards.length;

    cards.forEach((card, index) => {
      let offset = index - activePosition;

      if (offset > total / 2) {
        offset -= total;
      }

      if (offset < -total / 2) {
        offset += total;
      }

      const abs = Math.abs(offset);

      const x = offset * 245;
      const rotateY = offset * -28;

      const scale =
        abs < 0.01
          ? 1
          : Math.max(0.68, 1 - abs * 0.13);

      const z =
        abs < 0.01
          ? 80
          : -abs * 90;

      const opacity =
        abs > 2
          ? 0
          : abs < 0.01
            ? 1
            : 0.72 - abs * 0.12;

      card.style.transform =
        `translateX(calc(-50% + ${x}px)) ` +
        `translateZ(${z}px) ` +
        `rotateY(${rotateY}deg) ` +
        `scale(${scale})`;

      card.style.opacity = opacity;

      card.style.filter =
        abs < 0.01
          ? "none"
          : "saturate(.72) brightness(.72)";

      card.style.zIndex = String(
        20 - Math.round(abs * 2)
      );

      card.style.pointerEvents =
        abs < 0.5 ? "auto" : "none";

      card.classList.toggle(
        "is-active",
        abs < 0.5
      );

      card.setAttribute(
        "aria-hidden",
        String(abs >= 0.5)
      );
    });

    if (counter) {
      counter.textContent =
        `${String(activeIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }

    dots.forEach((dot, index) => {
      dot.classList.toggle(
        "active",
        index === activeIndex
      );

      dot.setAttribute(
        "aria-current",
        index === activeIndex ? "true" : "false"
      );
    });
  }


  // GO TO PROJECT
  function goTo(index) {
    activeIndex =
      (index + cards.length) % cards.length;

    activePosition = activeIndex;

    renderCarousel();
    restartAuto();
  }


  // AUTO ROTATION
  function restartAuto() {
    clearInterval(autoTimer);

    if (!reducedMotion && !isDragging) {
      autoTimer = setInterval(() => {
        activeIndex =
          (activeIndex + 1) % cards.length;

        activePosition = activeIndex;

        renderCarousel();
      }, 4200);
    }
  }


  // PREVIOUS BUTTON
  prev?.addEventListener("click", () => {
    goTo(activeIndex - 1);
  });


  // NEXT BUTTON
  next?.addEventListener("click", () => {
    goTo(activeIndex + 1);
  });


  // DOT NAVIGATION
  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      const index = Number(dot.dataset.go);

      if (Number.isFinite(index)) {
        goTo(index);
      }
    });
  });


  // PAUSE WHEN HOVERING
  stage.addEventListener("mouseenter", () => {
    clearInterval(autoTimer);
  });

  stage.addEventListener("mouseleave", () => {
    if (!isDragging) restartAuto();
  });


  // PAUSE WHEN FOCUSED
  stage.addEventListener("focusin", () => {
    clearInterval(autoTimer);
  });

  stage.addEventListener("focusout", () => {
    if (!isDragging) restartAuto();
  });


  // ==========================================
  // TOUCH + MOUSE DRAG ROTATION
  // ==========================================

  stage.style.touchAction = "pan-y";

 
  stage.addEventListener("pointerdown", event => {
  // Allow project links and buttons to work normally
  if (event.target.closest("a, button")) {
    return;
  }

  if (event.pointerType === "mouse" && event.button !== 0) {
    return;
  }

  isDragging = true;
  dragStartX = event.clientX;
  dragStartPosition = activePosition;

  clearInterval(autoTimer);
  stage.classList.add("is-dragging");

  stage.setPointerCapture(event.pointerId);
  });


  stage.addEventListener("pointermove", event => {
    if (!isDragging) return;

    const deltaX = event.clientX - dragStartX;

    activePosition =
      dragStartPosition - deltaX / 245;

    const total = cards.length;

    activePosition =
      ((activePosition % total) + total) % total;

    renderCarousel();
  });


  function stopDragging() {
    if (!isDragging) return;

    isDragging = false;

    activeIndex =
      Math.round(activePosition) % cards.length;

    activePosition = activeIndex;

    stage.classList.remove("is-dragging");

    renderCarousel();
    restartAuto();
  }


  stage.addEventListener("pointerup", stopDragging);

  stage.addEventListener("pointercancel", stopDragging);

  stage.addEventListener(
    "lostpointercapture",
    stopDragging
  );


  // Keyboard support when the showcase is in view
  document.addEventListener("keydown", event => {
    const rect = stage.getBoundingClientRect();
    const showcaseInView = rect.top < window.innerHeight && rect.bottom > 0;
    if (!showcaseInView) return;
    if (event.key === "ArrowLeft") goTo(activeIndex - 1);
    if (event.key === "ArrowRight") goTo(activeIndex + 1);
  });

  // Pause auto-rotation while the tab is hidden
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearInterval(autoTimer);
    } else if (!isDragging) {
      restartAuto();
    }
  });

  // INITIALIZE
  renderCarousel();
  restartAuto();

})();
