(function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#site-nav");
  const header = document.querySelector(".site-header");

  function setOpen(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
    document.body.classList.toggle("nav-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });
  }

  if (header) {
    const onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const topic = new URLSearchParams(window.location.search).get("topic");
  const topicField = document.querySelector("#topic");
  if (topic && topicField) {
    const match = Array.prototype.some.call(topicField.options, function (option) {
      return option.value === topic;
    });
    if (match) topicField.value = topic;
  }

  const form = document.querySelector("#contact-form");
  if (!form) return;

  const status = document.querySelector("#form-status");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let valid = true;

    ["firstName", "lastName", "email", "message"].forEach(function (name) {
      const input = form.elements[name];
      const error = form.querySelector('[data-error-for="' + name + '"]');
      const message = validate(name, String(input.value || "").trim());
      input.setAttribute("aria-invalid", message ? "true" : "false");
      if (error) error.textContent = message;
      if (message) valid = false;
    });

    if (!valid) {
      if (status) status.textContent = "Check the highlighted fields and try again.";
      const firstInvalid = form.querySelector("[aria-invalid='true']");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const firstName = String(form.elements.firstName.value).trim();
    const lastName = String(form.elements.lastName.value).trim();
    const email = String(form.elements.email.value).trim();
    const organization = String(form.elements.organization.value || "").trim();
    const topicValue = String(form.elements.topic.value || "").trim();
    const message = String(form.elements.message.value).trim();
    const topicLabel = topicField && topicField.selectedOptions.length
      ? topicField.selectedOptions[0].textContent
      : topicValue;

    const subject = "CuraTech inquiry from " + firstName + " " + lastName;
    const lines = [
      "Name: " + firstName + " " + lastName,
      "Email: " + email
    ];
    if (organization) lines.push("Organization: " + organization);
    if (topicValue) lines.push("Topic: " + topicLabel);
    lines.push("");
    lines.push(message);

    const href = "mailto:contactus@curatechconsulting.ca?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(lines.join("\n"));

    if (status) {
      status.textContent = "Opening your email app with this message addressed to contactus@curatechconsulting.ca. If nothing opens, write to that address directly.";
    }
    window.location.href = href;
  });

  function validate(name, value) {
    if (!value && name === "firstName") return "Enter a first name.";
    if (!value && name === "lastName") return "Enter a last name.";
    if (!value && name === "email") return "Enter an email address.";
    if (!value && name === "message") return "Enter a message.";
    if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return "Enter an email address like name@agency.gov.";
    }
    return "";
  }
})();
