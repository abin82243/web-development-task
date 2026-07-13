const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const message = document.getElementById("message").value.trim();

    if (name == "" || email == "" || phone == "" || message == "") {
      alert("Please fill all the fields.");

      return;
    }

    document.getElementById("successMsg").innerHTML =
      "✅ Thank you! Your message has been sent successfully.";

    document.getElementById("successMsg").style.color = "green";

    form.reset();
  });
}
