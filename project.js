/* ==========================================================
   PROJECT DETAIL PAGE — Reading progress + active section
========================================================== */

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const railLinks = document.querySelectorAll(".rail-links a");
const projectSections = document.querySelectorAll(".project-main section");

function updateProgressAndActive() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0;

  if (progressFill) progressFill.style.width = progress + "%";
  if (progressText) progressText.textContent = progress + "%";

  let currentId = projectSections[0]?.id || "";

  projectSections.forEach((section) => {
    const sectionTop = section.offsetTop - 180;
    if (scrollTop >= sectionTop) currentId = section.id;
  });

  // Force last section active near bottom
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20) {
    const last = projectSections[projectSections.length - 1];
    if (last) currentId = last.id;
  }

  railLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
  });
}

window.addEventListener("scroll", updateProgressAndActive, { passive: true });
window.addEventListener("load", updateProgressAndActive);

/* Smooth scroll for rail links */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const href = a.getAttribute("href");
    if (href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 100;
    window.scrollTo({ top, behavior: "smooth" });
  });
});

/* Reveal content cards on scroll */
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".content-card").forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(24px)";
    card.style.transition = "opacity 0.7s cubic-bezier(0.22,1,0.36,1), transform 0.7s cubic-bezier(0.22,1,0.36,1)";
    io.observe(card);
  });
}
