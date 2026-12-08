"use strict";

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  // Close mobile menu when a navigation link is selected
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

// Automatically select a service when its card is clicked
const serviceSelect = document.getElementById("service");

if (serviceSelect) {
  document.querySelectorAll("[data-service]").forEach((link) => {
    link.addEventListener("click", () => {
      const selectedService = link.dataset.service;

      const matchingOption = Array.from(serviceSelect.options).find(
        (option) =>
          option.value === selectedService ||
          option.textContent.trim() === selectedService
      );

      if (matchingOption) {
        serviceSelect.value =
          matchingOption.value || matchingOption.textContent.trim();
      }
    });
  });
}

// Contact form
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const formData = new FormData(contactForm);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const service = String(formData.get("service") || "").trim();
    const budget = String(formData.get("budget") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !service || !message) {
      formStatus.textContent = "Please complete all required fields.";
      formStatus.style.color = "#b42318";
      return;
    }

    // Email subject
    const subject = `Project enquiry from ${name}`;

    // Email body
    const body = [
      "Hello Diginex,",
      "",
      "I would like to discuss a project.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Service: ${service}`,
      `Estimated budget: ${budget || "Not specified"}`,
      "",
      "Project details:",
      message
    ].join("\n");

    // Replace this with your actual business email address
    const businessEmail = "your-email@example.com";

    // Prepare the email
    const mailtoUrl = `mailto:${businessEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    formStatus.style.color = "#5b2785";
    formStatus.textContent =
      "Opening your email application. Please review and send your enquiry.";

    // Open the visitor's default email application
    window.location.href = mailtoUrl;
  });
}

// Automatically update the copyright year
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}