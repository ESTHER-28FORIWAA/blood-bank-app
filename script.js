document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  const donorForm = document.getElementById("donor-form");
  const requestForm = document.getElementById("request-form");
  const contactForm = document.getElementById("contact-form");

  const showMessage = (form, message) => {
    const target = form.querySelector(".form-message");
    if (target) {
      target.textContent = message;
      setTimeout(() => {
        target.textContent = "";
      }, 2200);
    }
  };

  donorForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    showMessage(donorForm, "Thank you! Your donor registration has been received.");
    donorForm.reset();
  });

  requestForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    showMessage(requestForm, "Your blood request is being reviewed by our care team.");
    requestForm.reset();
  });

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    showMessage(contactForm, "Thanks for reaching out. We will contact you shortly.");
    contactForm.reset();
  });
});
