(function () {
  var header = document.querySelector("[data-header]");
  var drawer = document.querySelector("[data-drawer]");
  var openButton = document.querySelector("[data-open-nav]");
  var yearNode = document.querySelector("[data-year]");

  if (yearNode) yearNode.textContent = String(new Date().getFullYear());

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 16);
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function setDrawer(open) {
    if (!drawer || !openButton) return;
    drawer.dataset.open = open ? "true" : "false";
    drawer.toggleAttribute("inert", !open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    openButton.setAttribute("aria-expanded", open ? "true" : "false");
    openButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      var closeButton = drawer.querySelector("[data-close-nav]");
      if (closeButton) closeButton.focus();
    }
  }

  if (openButton && drawer) {
    openButton.addEventListener("click", function () {
      setDrawer(drawer.dataset.open !== "true");
    });
    drawer.querySelectorAll("[data-close-nav]").forEach(function (node) {
      node.addEventListener("click", function () {
        setDrawer(false);
        openButton.focus();
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawer.dataset.open === "true") {
        setDrawer(false);
        openButton.focus();
      }
    });
  }

  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var delay = entry.target.getAttribute("data-delay") || "0";
          entry.target.style.transitionDelay = delay + "ms";
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach(function (node) {
      observer.observe(node);
    });
  } else {
    reveals.forEach(function (node) {
      node.classList.add("is-visible");
    });
  }

  var form = document.querySelector("[data-contact-form]");
  if (!form) return;

  var success = document.querySelector("[data-form-success]");
  var fallback = document.querySelector("[data-mailto-fallback]");
  var address = "allentsang@everspringpictures.com";

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var name = String(data.get("name") || "").trim();
    var email = String(data.get("email") || "").trim();
    var company = String(data.get("company") || "").trim();
    var film = String(data.get("film") || "").trim();
    var message = String(data.get("message") || "").trim();
    var subject = "EverSpring Pictures — " + film;
    var body = [
      "Name: " + name,
      "Email: " + email,
      "Company / studio: " + (company || "—"),
      "Title: " + film,
      "",
      message
    ].join("\n");
    var href =
      "mailto:" +
      address +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);

    if (fallback) fallback.href = href;
    if (success) {
      form.hidden = true;
      success.hidden = false;
    }
    window.location.href = href;
  });
})();
