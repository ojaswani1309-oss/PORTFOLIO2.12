(function () {
  "use strict";

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Theme toggle */
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const root = document.documentElement;
  const STORAGE_KEY = "portfolio-theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      const isLight = theme === "light";
      themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
      );
      themeToggle.querySelector("span").textContent = isLight ? "🌙" : "☀";
    }
  }

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme === "light" || savedTheme === "dark") {
    applyTheme(savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const next =
        root.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
      localStorage.setItem(STORAGE_KEY, next);
    });
  }

  /* Contact form validation */
  const form = document.getElementById("contact-form");
  if (!form) return;

  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("name-error"),
      validate: function (value) {
        if (!value.trim()) return "Name is required.";
        if (value.trim().length < 2) return "Name must be at least 2 characters.";
        return "";
      },
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("email-error"),
      validate: function (value) {
        if (!value.trim()) return "Email is required.";
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!pattern.test(value)) return "Enter a valid email address.";
        return "";
      },
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("message-error"),
      validate: function (value) {
        if (!value.trim()) return "Message is required.";
        if (value.trim().length < 10)
          return "Message must be at least 10 characters.";
        return "";
      },
    },
  };

  const statusEl = document.getElementById("form-status");

  function showFieldError(key, message) {
    const field = fields[key];
    if (!field.input || !field.error) return;
    field.input.setAttribute("aria-invalid", message ? "true" : "false");
    field.error.textContent = message;
  }

  Object.keys(fields).forEach(function (key) {
    const field = fields[key];
    if (!field.input) return;
    field.input.addEventListener("input", function () {
      showFieldError(key, field.validate(field.input.value));
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (statusEl) statusEl.textContent = "";

    let hasError = false;
    Object.keys(fields).forEach(function (key) {
      const field = fields[key];
      const message = field.validate(field.input.value);
      showFieldError(key, message);
      if (message) hasError = true;
    });

    if (hasError) {
      if (statusEl) {
        statusEl.textContent = "Please fix the errors above.";
        statusEl.style.color = "var(--color-error)";
      }
      return;
    }

    if (statusEl) {
      statusEl.style.color = "var(--color-success)";
      statusEl.textContent =
        "Thank you! Your message was validated successfully (demo — no server).";
    }
    form.reset();
    Object.keys(fields).forEach(function (key) {
      showFieldError(key, "");
    });
  });
})();
