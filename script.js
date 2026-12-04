// Felix Fit — small, beginner-friendly interactions

// Update the copyright year automatically.
document.querySelector("#year").textContent = new Date().getFullYear();

// Add a shadow to the navigation when the page scrolls.
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});

// Reveal sections as they enter the screen.
const revealItems = document.querySelectorAll(".fade-left, .fade-right");
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealItems.forEach((item) => revealObserver.observe(item));

// Show a simple confirmation when the enquiry form is submitted.
// This demo does not send data to a server.
const contactForm = document.querySelector("#contactForm");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Thanks for your enquiry! Felix will be in touch soon.");
  contactForm.reset();
});
