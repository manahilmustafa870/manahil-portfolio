/* ==========================================================
   MANAHIL MUSTAFA — PORTFOLIO JS
   Real 3D n8n hero · Minimal 3D bg · Slider · Cursor
========================================================== */

/* ============ 0. PRELOADER (JS finishes what CSS starts) ============ */
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  setTimeout(() => preloader?.classList.add("hide"), 2500);
});



/* ============ 2. MINIMAL 3D BACKGROUND ============ */
/*   4 slow-floating wireframe shapes — icosahedron, torus, octahedron.
     Sparse, elegant, not busy. */
;

/* ============ 3. HERO 3D — real 3D n8n object ============ */
(function initHero3D() {
  const stage = document.getElementById("hero3d");
  if (!stage || typeof THREE === "undefined") return;

  // Wait until stage has size (avoid width:0 render)
 const size = () => {
  const s = Math.min(stage.clientWidth, stage.clientHeight);
  return s > 0 ? s : Math.min(window.innerWidth * 0.85, 420);
};

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.z = 8;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(size(), size());
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  stage.appendChild(renderer.domElement);

  // Group everything so it rotates together
  const group = new THREE.Group();
  scene.add(group);

  // === Central icosahedron (main showpiece) ===
  const coreGeo = new THREE.IcosahedronGeometry(2.0, 0);

  // Solid glass-like inner core
  const coreMat = new THREE.MeshBasicMaterial({
    color: 0x0a0a20,
    transparent: true,
    opacity: 0.15,
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  group.add(core);

  // Cyan wireframe on top
  const coreWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(coreGeo),
    new THREE.LineBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.95 })
  );
  group.add(coreWire);

  // === Vertex glow points (dot at each vertex) ===
  const posArr = coreGeo.attributes.position.array;
  const uniquePoints = [];
  for (let i = 0; i < posArr.length; i += 3) {
    uniquePoints.push(posArr[i], posArr[i + 1], posArr[i + 2]);
  }
  const glowGeo = new THREE.BufferGeometry();
  glowGeo.setAttribute("position", new THREE.Float32BufferAttribute(uniquePoints, 3));
  const glowMat = new THREE.PointsMaterial({
    color: 0xff2e9a,
    size: 0.16,
    transparent: true,
    opacity: 1,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const vertexGlow = new THREE.Points(glowGeo, glowMat);
  group.add(vertexGlow);

  // === Outer wire sphere ===
  const outerSphere = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.SphereGeometry(2.4, 16, 12)),
    new THREE.LineBasicMaterial({ color: 0x7b61ff, transparent: true, opacity: 0.25 })
  );
  group.add(outerSphere);

  // === Two crossed torus rings ===
  const ringGeo = new THREE.TorusGeometry(2.0, 0.012, 6, 80);
  const ringA = new THREE.Mesh(
    ringGeo,
    new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.85 })
  );
  const ringB = new THREE.Mesh(
    ringGeo,
    new THREE.MeshBasicMaterial({ color: 0xff2e9a, transparent: true, opacity: 0.85 })
  );
  ringA.rotation.x = Math.PI / 2;
  ringB.rotation.x = Math.PI / 2.4;
  ringB.rotation.y = Math.PI / 3;
  group.add(ringA);
  group.add(ringB);

  // === Orbiting satellite dots ===
  const satellites = [];
  for (let i = 0; i < 3; i++) {
    const sat = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 12, 12),
      new THREE.MeshBasicMaterial({
        color: i === 0 ? 0x00f0ff : i === 1 ? 0xff2e9a : 0xffd54a,
      })
    );
    scene.add(sat);
    satellites.push({
      mesh: sat,
      radius: 2.8 + i * 0.35,
      speed: 0.4 + i * 0.15,
      offset: (i * Math.PI * 2) / 3,
      tilt: (i - 1) * 0.4,
    });
  }

  // Ambient light + neon accent lights (for future MeshStandardMaterial upgrades)
  scene.add(new THREE.AmbientLight(0xffffff, 0.4));

  // === Mouse interaction ===
  
  // === Cursor magnetic interaction ===
let mouseX = 0, mouseY = 0;
let targetRotX = 0, targetRotY = 0;
let targetScale = 1;

stage.addEventListener("mousemove", (e) => {
  const rect = stage.getBoundingClientRect();
  mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
  mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  targetRotY = mouseX * 1.0;     // stronger rotation
  targetRotX = mouseY * 0.7;
  targetScale = 1.08;             // subtle grow on hover
});
stage.addEventListener("mouseleave", () => {
  targetRotX = 0; targetRotY = 0;
  targetScale = 1;
});

// Touch support for mobile cursor effect
stage.addEventListener("touchmove", (e) => {
  if (!e.touches[0]) return;
  const rect = stage.getBoundingClientRect();
  mouseX = ((e.touches[0].clientX - rect.left) / rect.width - 0.5) * 2;
  mouseY = ((e.touches[0].clientY - rect.top) / rect.height - 0.5) * 2;
  targetRotY = mouseX * 1.0;
  targetRotX = mouseY * 0.7;
  targetScale = 1.08;
}, { passive: true });
stage.addEventListener("touchend", () => {
  targetRotX = 0; targetRotY = 0;
  targetScale = 1;
});

  // Resize with observer for stage
  const ro = new ResizeObserver(() => {
    const s = size();
    renderer.setSize(s, s);
  });
  ro.observe(stage);

  let running = true;
  document.addEventListener("visibilitychange", () => { running = !document.hidden; });

  const clock = new THREE.Clock();
  (function tick() {
    requestAnimationFrame(tick);
    if (!running) return;
    const t = clock.getElapsedTime();

    // Auto-rotation with mouse influence
    group.rotation.y += 0.004;
    group.rotation.x += (targetRotX - group.rotation.x + Math.sin(t * 0.3) * 0.1) * 0.05;
    group.rotation.y += (targetRotY - group.rotation.y) * 0.02;

    // Counter-rotate rings for dynamism
    ringA.rotation.z = t * 0.6;
    ringB.rotation.z = -t * 0.4;
    outerSphere.rotation.y = t * 0.15;
    outerSphere.rotation.x = t * 0.1;

    // Pulse the vertex glow
    vertexGlow.material.size = 0.14 + Math.sin(t * 2) * 0.04;

    // Orbit satellites
    satellites.forEach((s) => {
      s.mesh.position.x = Math.cos(t * s.speed + s.offset) * s.radius;
      s.mesh.position.z = Math.sin(t * s.speed + s.offset) * s.radius;
      s.mesh.position.y = Math.sin(t * s.speed * 0.7 + s.offset) * s.tilt;
    });
// Smooth scale interpolation for premium hover feel
const currentScale = group.scale.x;
const newScale = currentScale + (targetScale - currentScale) * 0.08;
group.scale.set(newScale, newScale, newScale);
    renderer.render(scene, camera);
  })();
})();

/* ============ 4. HEADER SCROLL + NAV ACTIVE ============ */
const header = document.querySelector(".header");
const navLinks = document.querySelectorAll(".main-nav a, .mobile-menu a[href^='#']");
const secs = ["home", "projects", "skills", "about", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

addEventListener("scroll", () => {
  if (header) header.classList.toggle("scrolled", scrollY > 30);
  const pos = scrollY + 140;
  let current = "home";
  secs.forEach((s) => { if (pos >= s.offsetTop) current = s.id; });
  navLinks.forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + current);
  });
}, { passive: true });

/* ============ 5. MOBILE MENU ============ */
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
menuBtn?.addEventListener("click", () => {
  const open = mobileMenu.classList.toggle("is-open");
  menuBtn.classList.toggle("is-open", open);
});
mobileMenu?.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    mobileMenu.classList.remove("is-open");
    menuBtn?.classList.remove("is-open");
  });
});

/* ============ 6. SKILLS STAGGERED REVEAL (IO) ============ */
(function skillsReveal() {
  const cards = document.querySelectorAll(".skill-card");
  if (!("IntersectionObserver" in window) || !cards.length) return;
  // Only apply reveal-init if IntersectionObserver is supported and card is off-screen
  cards.forEach((c) => c.classList.add("reveal-init"));

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add("reveal-in"), i * 60);
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  cards.forEach((c) => io.observe(c));

  // Failsafe: if for any reason IO doesn't fire in 3s, force reveal
  setTimeout(() => cards.forEach((c) => c.classList.add("reveal-in")), 3500);
})();

/* ============ 7. STAT COUNTERS ============ */
(function statCounters() {
  const counters = document.querySelectorAll(".stat-num h3[data-count]");
  if (!("IntersectionObserver" in window) || !counters.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = +el.dataset.count;
        const dur = 1600, t0 = performance.now();
        (function step(now) {
          const p = Math.min((now - t0) / dur, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(step);
        })(performance.now());
        io.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((c) => io.observe(c));
})();

/* ============ 8. PROJECTS SLIDER (with arrows + dots) ============ */
(function projectsSlider() {
  const track = document.getElementById("projectsTrack");
  if (!track) return;
  const cards = track.querySelectorAll(".project-card");
  const prev = document.querySelector(".prev-project");
  const next = document.querySelector(".next-project");
  const dotsBox = document.getElementById("sliderDots");
  let idx = 0;

  function visible() {
    if (innerWidth <= 820) return 1;
    if (innerWidth <= 1100) return 2;
    return 3;
  }

  function maxIdx() { return Math.max(0, cards.length - visible()); }

  function buildDots() {
    if (!dotsBox) return;
    dotsBox.innerHTML = "";
    const total = maxIdx() + 1;
    for (let i = 0; i < total; i++) {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", `Go to slide ${i + 1}`);
      b.addEventListener("click", () => { idx = i; render(); });
      dotsBox.appendChild(b);
    }
  }

  function render() {
    idx = Math.max(0, Math.min(idx, maxIdx()));
    const cardW = cards[0].offsetWidth;
    const gap = 24;
    track.style.transform = `translateX(-${idx * (cardW + gap)}px)`;

    if (dotsBox) {
      dotsBox.querySelectorAll("button").forEach((b, i) => {
        b.classList.toggle("active", i === idx);
      });
    }
    // arrows disabled at ends
    if (prev) prev.disabled = idx <= 0;
    if (next) next.disabled = idx >= maxIdx();
  }

  next?.addEventListener("click", () => { idx++; render(); });
  prev?.addEventListener("click", () => { idx--; render(); });

  addEventListener("resize", () => { buildDots(); render(); });

  // touch swipe
  let startX = 0, dragging = false;
  track.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX; dragging = true;
  }, { passive: true });
  track.addEventListener("touchend", (e) => {
    if (!dragging) return;
    dragging = false;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) {
      idx += dx < 0 ? 1 : -1;
      render();
    }
  }, { passive: true });

  buildDots();
  render();
})();

/* ============ 9. SMOOTH SCROLL ANCHORS ============ */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const href = a.getAttribute("href");
    if (href === "#" || href.length < 2) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + scrollY - 80;
    scrollTo({ top, behavior: "smooth" });
  });
});



/* ============ 10. PORTRAIT 3D CURSOR TILT ============ */
