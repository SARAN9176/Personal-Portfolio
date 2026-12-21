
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
// 8. WIRED SETS PROJECT SHOWCASE
// Hanging wires, gentle sway, cursor tilt,
// tune-in hover/focus and mobile dot carousel
// ==========================================

(() => {
  const stage = document.getElementById("wiredStage");
  const grid = document.getElementById("wiredGrid");
  const svg = document.getElementById("wiredLines");
  const wraps = [...document.querySelectorAll(".wired-set-wrap")];
  const sets = [...document.querySelectorAll(".wired-set")];
  const dots = [...document.querySelectorAll("#wiredDots button")];

  if (!stage || !grid || sets.length === 0) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function setActive(index) {
    sets.forEach((set, i) => {
      set.classList.toggle("is-active", i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
      dot.setAttribute("aria-current", i === index ? "true" : "false");
    });
  }

  sets.forEach((set, index) => {
    set.addEventListener("pointerenter", () => setActive(index));
    set.addEventListener("focusin", () => setActive(index));
    set.addEventListener("click", event => {
      if (window.matchMedia("(hover: none)").matches &&
          !set.classList.contains("is-active") &&
          !event.target.closest("a")) {
        setActive(index);
      }
    });
  });

  function drawWires() {
    if (!svg || window.innerWidth <= 640) return;
    const stageRect = stage.getBoundingClientRect();
    const originX = stageRect.width / 2;
    const originY = 0;

    svg.setAttribute("viewBox", `0 0 ${stageRect.width} ${stageRect.height}`);
    svg.innerHTML = wraps.map(wrap => {
      const rect = wrap.getBoundingClientRect();
      const x = rect.left - stageRect.left + rect.width / 2;
      const y = rect.top - stageRect.top;
      return `<line x1="${originX}" y1="${originY}" x2="${x}" y2="${y}"></line>`;
    }).join("");
  }

  let wireFrame = null;
  function scheduleWires() {
    cancelAnimationFrame(wireFrame);
    wireFrame = requestAnimationFrame(drawWires);
  }

  window.addEventListener("resize", scheduleWires);
  window.addEventListener("load", scheduleWires);
  scheduleWires();
  setTimeout(scheduleWires, 350);

  if (!reducedMotion && window.matchMedia("(pointer:fine)").matches) {
    let tiltFrame = null;
    stage.addEventListener("pointermove", event => {
      cancelAnimationFrame(tiltFrame);
      tiltFrame = requestAnimationFrame(() => {
        const rect = stage.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - .5;
        const py = (event.clientY - rect.top) / rect.height - .5;
        sets.forEach((set, index) => {
          const column = index % 3;
          const baseY = (column - 1) * -3;
          set.style.setProperty("--ry", `${baseY + px * 10}deg`);
          set.style.setProperty("--rx", `${py * -6}deg`);
        });
      });
    });

    stage.addEventListener("pointerleave", () => {
      sets.forEach(set => {
        set.style.setProperty("--rx", "0deg");
        set.style.setProperty("--ry", "0deg");
      });
    });
  }

  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      const index = Number(dot.dataset.go);
      const wrap = wraps[index];
      if (!wrap) return;
      setActive(index);
      wrap.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "nearest",
        inline: "center"
      });
    });
  });

  let scrollFrame = null;
  grid.addEventListener("scroll", () => {
    if (window.innerWidth > 640) return;
    cancelAnimationFrame(scrollFrame);
    scrollFrame = requestAnimationFrame(() => {
      const gridRect = grid.getBoundingClientRect();
      let closest = 0;
      let closestDistance = Infinity;
      wraps.forEach((wrap, index) => {
        const rect = wrap.getBoundingClientRect();
        const distance = Math.abs(
          rect.left + rect.width / 2 - (gridRect.left + gridRect.width / 2)
        );
        if (distance < closestDistance) {
          closestDistance = distance;
          closest = index;
        }
      });
      setActive(closest);
    });
  }, { passive: true });

  setActive(0);
})();


// 9. SARAN ID CARD TAP / CLICK FLIP
(() => {
  const idCard = document.querySelector(".about-id-card");
  if (!idCard) return;

  function toggleIdCard() {
    const isFlipped = idCard.classList.toggle("is-flipped");
    idCard.setAttribute("aria-pressed", String(isFlipped));
  }

  idCard.addEventListener("click", toggleIdCard);
  idCard.addEventListener("keydown", event => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    if (!event.repeat) toggleIdCard();
  });
})();
