const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
  revealElements.forEach((element) => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const revealPoint = 115;

    if (elementTop < windowHeight - revealPoint) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

const quoteForm = document.getElementById("quoteForm");

quoteForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const email = document.getElementById("email").value;
  const service = document.getElementById("service").value;
  const city = document.getElementById("city").value;
  const message = document.getElementById("message").value;

  // Change this to your real WhatsApp number.
  // Example: if your number is (786) 123-4567, use 17861234567
  const businessPhone = "13055550198";

  const text = `
Hi, my name is ${name}.

I would like a free cleaning quote.

Service: ${service}
City / Area: ${city}
Phone: ${phone}
Email: ${email}

Message:
${message}
  `;

  const encodedText = encodeURIComponent(text);

  window.open(`https://wa.me/${businessPhone}?text=${encodedText}`, "_blank");
});
