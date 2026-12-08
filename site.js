(function () {
  var header = document.querySelector("[data-header]");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  var toggle = document.querySelector("[data-nav-toggle]");
  if (toggle) {
    var setMenuState = function () {
      var open = toggle.checked && window.matchMedia("(max-width: 1079px)").matches;
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    };
    toggle.addEventListener("change", setMenuState);
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.checked) {
        toggle.checked = false;
        setMenuState();
      }
    });
    document.querySelectorAll(".nav-links a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 1079px)").matches) {
          toggle.checked = false;
          setMenuState();
        }
      });
    });
    window.addEventListener("resize", function () {
      if (window.matchMedia("(min-width: 1080px)").matches) toggle.checked = false;
      setMenuState();
    });
  }

  var form = document.querySelector("[data-book-form]");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      var email = form.getAttribute("data-email") || "hello@corelate.example";
      var subject = form.getAttribute("data-subject") || "CoRelate — free discovery call";
      var data = new FormData(form);
      var lines = [];
      data.forEach(function (value, key) {
        if (key.charAt(0) === "_") return;
        lines.push(key + ": " + String(value).trim());
      });
      var status = form.querySelector("[data-form-status]");
      if (status) status.hidden = false;
      window.location.href =
        "mailto:" + email +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n"));
    });
  }
})();
