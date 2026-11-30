(function () {
  var menuBtn = document.querySelector(".menu-btn");
  var menu = document.getElementById("menu");
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
      var open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!open));
      document.body.classList.toggle("nav-open", !open);
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menuBtn.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        menuBtn.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      }
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  function escapeText(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function bindSampleForm(formId, msgId) {
    var form = document.getElementById(formId);
    var msg = document.getElementById(msgId);
    if (!form || !msg) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var nameField = form.querySelector("[name='name']");
      var name = nameField ? nameField.value.trim() : "";
      msg.innerHTML =
        "<strong>Thanks" +
        (name ? ", " + escapeText(name) : "") +
        " — this is a sample confirmation.</strong><br>The form is a placeholder and nothing was sent. On a live site, the practice would receive this request.";
      msg.classList.add("show");
      msg.setAttribute("role", "status");
      msg.focus();
      form.reset();
      var slotInput = form.querySelector("[name='preferred-slot']");
      if (slotInput) slotInput.value = "";
      document.querySelectorAll(".slot.is-selected").forEach(function (s) {
        s.classList.remove("is-selected");
        s.setAttribute("aria-pressed", "false");
      });
      var chosen = document.getElementById("slot-chosen");
      if (chosen) chosen.textContent = "No sample time selected yet.";
    });
  }

  bindSampleForm("consult-form", "consult-form-msg");

  var calendar = document.querySelector("[data-calendar]");
  if (calendar) {
    var hidden = document.getElementById("preferred-slot");
    var chosen = document.getElementById("slot-chosen");
    calendar.querySelectorAll(".slot[data-slot]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.disabled || btn.getAttribute("aria-disabled") === "true") return;
        calendar.querySelectorAll(".slot.is-selected").forEach(function (s) {
          s.classList.remove("is-selected");
          s.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-selected");
        btn.setAttribute("aria-pressed", "true");
        var label = btn.getAttribute("data-slot");
        if (hidden) hidden.value = label;
        if (chosen) {
          chosen.innerHTML =
            "Selected: <strong>" +
            escapeText(label) +
            "</strong>. This calendar is a placeholder. A live practice would confirm the time in a scheduling tool. Nothing has been booked.";
        }
      });
    });
  }

  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && els.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach(function (el) {
      io.observe(el);
    });
  } else {
    els.forEach(function (el) {
      el.classList.add("in");
    });
  }
})();
