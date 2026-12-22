"use strict";

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    formStatus.textContent = "✓ Thank you for your message! We will get back to you soon.";
    contactForm.reset();

    setTimeout(function () {
      formStatus.textContent = "";
    }, 6000);
  });
}
