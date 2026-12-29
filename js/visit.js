/* ==========================================================================
   NOIR & BEAN — Visit Us Contact Form Validation (Demo Only)
   ========================================================================== */

(function () {
  "use strict";

  const form = document.getElementById("contact-form");
  const confirmation = document.getElementById("form-confirmation");
  if (!form || !confirmation) return;

  const fields = {
    name: {
      input: document.getElementById("contact-name"),
      error: document.getElementById("error-name"),
      validate: (val) => {
        if (!val.trim()) return "Please enter your name.";
        if (val.trim().length < 2) return "Name should be at least 2 characters.";
        return "";
      }
    },
    email: {
      input: document.getElementById("contact-email"),
      error: document.getElementById("error-email"),
      validate: (val) => {
        if (!val.trim()) return "Please enter your email address.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim())) {
          return "Please enter a valid email address.";
        }
        return "";
      }
    },
    message: {
      input: document.getElementById("contact-message"),
      error: document.getElementById("error-message"),
      validate: (val) => {
        if (!val.trim()) return "Please write a short message.";
        if (val.trim().length < 12) {
          return "Please share at least 12 characters so we have context.";
        }
        return "";
      }
    }
  };

  const validateField = (key) => {
    const f = fields[key];
    const message = f.validate(f.input.value);
    f.error.textContent = message;
    f.input.closest(".field").classList.toggle("has-error", Boolean(message));
    f.input.setAttribute("aria-invalid", message ? "true" : "false");
    return !message;
  };

  Object.keys(fields).forEach((key) => {
    fields[key].input.addEventListener("blur", () => validateField(key));
    fields[key].input.addEventListener("input", () => {
      if (fields[key].error.textContent) validateField(key);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    confirmation.hidden = true;

    let firstInvalid = null;
    let allValid = true;

    Object.keys(fields).forEach((key) => {
      const ok = validateField(key);
      if (!ok) {
        allValid = false;
        if (!firstInvalid) firstInvalid = fields[key].input;
      }
    });

    if (!allValid) {
      firstInvalid.focus();
      return;
    }

    const senderName = fields.name.input.value.trim();
    const senderEmail = fields.email.input.value.trim();

    confirmation.innerHTML = `
      <span class="eyebrow eyebrow-plain" style="color:#dfa082;">Demo Confirmation</span>
      <h3 class="display-sm" style="color:#f3eee5;">Thank you, ${escapeHTML(senderName)}.</h3>
      <p>
        Your form inputs validated cleanly and would normally be queued for a reply to
        <strong>${escapeHTML(senderEmail)}</strong>. Because NOIR &amp; BEAN is a fictional
        portfolio demonstration, no message was transmitted to a real café or server.
      </p>
    `;
    confirmation.hidden = false;
    form.reset();
    Object.keys(fields).forEach((key) => {
      fields[key].input.closest(".field").classList.remove("has-error");
      fields[key].input.setAttribute("aria-invalid", "false");
      fields[key].error.textContent = "";
    });
    confirmation.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  function escapeHTML(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
})();
