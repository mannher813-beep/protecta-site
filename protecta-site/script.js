const toggle=document.querySelector(".menu-toggle");const nav=document.querySelector(".nav");toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰"});document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle?.setAttribute("aria-expanded","false");if(toggle)toggle.textContent="☰"}));document.getElementById("year").textContent=new Date().getFullYear();document.querySelectorAll("[data-service]").forEach(link=>link.addEventListener("click",()=>{const select=document.querySelector('select[name="service"]');if(select)select.value=link.dataset.service}));document.getElementById("bookingForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget);const msg=`Bonjour PROTECTA, je souhaite demander un rendez-vous.%0A%0ANom : ${encodeURIComponent(f.get("name"))}%0AService : ${encodeURIComponent(f.get("service"))}%0ABesoin : ${encodeURIComponent(f.get("details")||"Non précisé")}%0ADisponibilité : ${encodeURIComponent(f.get("availability")||"À convenir")}`;window.open(`https://wa.me/237687041443?text=${msg}`,"_blank","noopener")});
/* =========================================
   PROTECTA — SCROLL REVEAL & PROGRESS BAR
========================================= */

(() => {
  const progressTrack = document.createElement("div");
  progressTrack.className = "scroll-progress-track";
  progressTrack.setAttribute("aria-hidden", "true");

  const progressBar = document.createElement("span");
  progressBar.className = "scroll-progress-bar";
  progressTrack.appendChild(progressBar);
  document.body.prepend(progressTrack);

  let ticking = false;

  function updateScrollProgress() {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollable > 0
      ? window.scrollY / scrollable
      : 0;

    progressBar.style.transform =
      `scaleX(${Math.min(1, Math.max(0, progress))})`;

    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollProgress);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener("resize", updateScrollProgress);
  updateScrollProgress();

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reduceMotion) return;

  const revealTargets = document.querySelectorAll([
    ".intro > div",
    ".intro > p",
    ".section-heading",
    ".service-card",
    ".steps article",
    ".promise-icon",
    ".promise > div",
    ".promise > .btn",
    ".gallery-grid figure",
    ".faq details",
    ".contact-copy",
    ".booking-form",
    ".footer > *"
  ].join(","));

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -45px 0px"
  });

  revealTargets.forEach((element, index) => {
    element.classList.add("scroll-reveal");
    element.style.setProperty(
      "--reveal-delay",
      `${(index % 4) * 90}ms`
    );
    observer.observe(element);
  });
})();


// PROTECTA — partage natif et copie du lien
document.addEventListener("click", async (event) => {
  const nativeButton = event.target.closest(".share-native");
  const copyButton = event.target.closest(".share-copy");
  const button = nativeButton || copyButton;
  if (!button) return;

  const url = button.dataset.shareUrl;
  const title = button.dataset.shareTitle || "PROTECTA";
  const text = button.dataset.shareText || "Découvrez ce service PROTECTA.";
  if (!url) return;

  if (nativeButton && navigator.share) {
    try {
      await navigator.share({ title, text, url });
    } catch (error) {
      if (error.name !== "AbortError") console.error("Partage impossible :", error);
    }
    return;
  }

  try {
    await navigator.clipboard.writeText(url);
    const oldText = button.textContent;
    button.textContent = "Lien copié ✓";
    window.setTimeout(() => { button.textContent = oldText; }, 1800);
  } catch {
    window.prompt("Copiez ce lien :", url);
  }
});
