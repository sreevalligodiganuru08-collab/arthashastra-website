document.addEventListener("DOMContentLoaded", () => {

  const form = document.querySelector(".contact-form");

  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();
    const company = form.querySelector('input[placeholder="Company Name"]')?.value.trim();
    const message = form.querySelector("textarea").value.trim();

    // Basic validation
    if (!name || !email || !message) {
      showToast("Please fill all required fields");
      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showToast("Please enter a valid email");
      return;
    }

    // Fake loading effect
    const button = form.querySelector("button");
    const originalText = button.textContent;

    button.textContent = "Sending...";
    button.disabled = true;

    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;

      form.reset();

      showToast("Message sent successfully!");
    }, 1200);
  });

  function showToast(message) {
    let toast = document.createElement("div");
    toast.className = "toast-message";
    toast.innerText = message;

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("show");
    }, 100);

    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  }

});