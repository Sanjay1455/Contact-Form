document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Stop form from submitting

    // Get input values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    // Error message elements
    let nameError = document.querySelector("#name + .error-message");
    let emailError = document.querySelector("#email + .error-message");
    let messageError = document.querySelector("#message + .error-message");
    let successMessage = document.getElementById("successMessage");

    // Reset error messages
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    // Validation flags
    let isValid = true;

    // Validate Name
    if (name === "") {
        nameError.textContent = "Name is required.";
        isValid = false;
    }

    // Validate Email using regex
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        emailError.textContent = "Email is required.";
        isValid = false;
    } else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    // Validate Message
    if (message === "") {
        messageError.textContent = "Message is required.";
        isValid = false;
    }

    // Show success message if valid
    if (isValid) {
        successMessage.textContent = "Form submitted successfully! ✅";
        document.getElementById("contactForm").reset();
    }
});
