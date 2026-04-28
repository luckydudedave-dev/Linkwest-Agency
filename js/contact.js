
document.addEventListener("DOMContentLoaded", function () {
  
  (function () {
    emailjs.init("DaBcWHNA40DcDK2fc");
  })();

  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    status.innerHTML = "Sending..."; // UX improvement

    const formData = {
      name: form.name.value,
      email: form.email.value,
      subject: form.subject.value,
      message: form.message.value,
    };

    emailjs
      .send("service_a0112ab", "template_oguh8je", formData)
      .then(function () {
        status.innerHTML = "✅ Message sent successfully!";
        form.reset();
      })
      .catch(function (error) {
        status.innerHTML = "❌ Failed to send message. Try again.";
        console.error("EmailJS Error:", error);
      });
  });

});

