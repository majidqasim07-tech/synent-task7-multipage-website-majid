(() => {
  const menuButton = document.querySelector(".menu");
  const nav = document.querySelector("#nav");

  if (menuButton && nav) {
    const closeMenu = () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "Menu";
    };

    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      nav.classList.toggle("open", !isOpen);
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.textContent = isOpen ? "Menu" : "Close";
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        closeMenu();
        menuButton.focus();
      }
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  const form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = form.elements.name.value.trim();
      const type = form.elements.type.value.trim();
      const message = form.elements.message.value.trim();
      const status = form.querySelector(".form-status");

      if (!name || !type || !message) {
        status.textContent = "Please complete all fields before preparing the email.";
        return;
      }

      const subject = encodeURIComponent(`Project enquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nProject type: ${type}\n\nProject details:\n${message}`
      );
      status.textContent = "Your email app should open with the enquiry ready to review.";
      window.location.href = `mailto:majidqasim06@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();
// Fade content in as it scrolls into view. Without JavaScript everything stays visible.
(() => {
  if (!("IntersectionObserver" in window)) return;
  const items = document.querySelectorAll(
    ".intro-grid > div, .section-heading, .service-row, .detail-content, .detail-side, .process-list li, .closing-inner, .ready-grid > div, .contact-aside, .contact-form"
  );
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      observer.unobserve(target);
      target.classList.add("in");
      // Drop the reveal classes afterwards so hover transitions work normally.
      target.addEventListener("transitionend", (event) => {
        if (event.target === target && event.propertyName === "transform") target.classList.remove("reveal", "in");
      });
    });
  }, { threshold: 0.1 });
  document.documentElement.classList.add("js");
  items.forEach((item) => { item.classList.add("reveal"); observer.observe(item); });
})();
