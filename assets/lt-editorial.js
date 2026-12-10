(() => {
  const body = document.body;
  if (!body.classList.contains("template-index")) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = document.querySelector(".hero");

  if (hero) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => hero.classList.add("is-ready"));
    });
  }

  const revealTargets = [
    ...document.querySelectorAll(".section-resource-list__header"),
    ...document.querySelectorAll(".resource-list__item"),
    ...document.querySelectorAll(".lt-manifesto__copy, .lt-manifesto__aside"),
  ];

  revealTargets.forEach((element, index) => {
    element.classList.add("lt-reveal");
    element.style.setProperty("--lt-reveal-delay", `${Math.min(index * 60, 360)}ms`);
  });

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((element) => element.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealTargets.forEach((element) => observer.observe(element));
  }

  const progress = document.createElement("div");
  progress.className = "lt-scroll-progress";
  progress.setAttribute("aria-hidden", "true");

  const progressBar = document.createElement("div");
  progressBar.className = "lt-scroll-progress__bar";
  progress.appendChild(progressBar);
  body.appendChild(progress);

  let ticking = false;
  let heroHeight = hero ? hero.offsetHeight : 0;

  const update = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    body.classList.toggle("lt-scrolled", scrollY > 8);

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(scrollY / maxScroll, 1) : 0;
    progressBar.style.width = `${ratio * 100}%`;

    if (hero) {
      const parallax =
        reduceMotion || scrollY > heroHeight
          ? 0
          : Math.min(scrollY * 0.12, heroHeight * 0.12);
      hero.style.setProperty("--lt-hero-parallax", `${parallax}px`);
    }

    ticking = false;
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener(
    "resize",
    () => {
      heroHeight = hero ? hero.offsetHeight : 0;
      onScroll();
    },
    { passive: true }
  );

  update();
})();
