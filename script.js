document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("message").textContent =
        "Thank you! Your form was submitted.";

    this.reset();
});