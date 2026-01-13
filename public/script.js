document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("contactForm");
    const submissionsList = document.getElementById("submissions");

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        // Clear previous errors
        document.querySelectorAll(".error-message").forEach(el => el.textContent = "");

        // Get form values
        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const age = document.getElementById("age").value.trim();
        const password = document.getElementById("password").value;
        const message = document.getElementById("message").value.trim();
        const gender = document.querySelector('input[name="gender"]:checked');

        let valid = true;

        // Username
        if (username.length < 3) {
            document.getElementById("usernameError").textContent = "At least 3 characters required";
            valid = false;
        }

        // Email
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!emailPattern.test(email)) {
            document.getElementById("emailError").textContent = "Invalid email format";
            valid = false;
        }

        // Age
        if (isNaN(age) || age <= 0) {
            document.getElementById("ageError").textContent = "Enter a valid age";
            valid = false;
        }

        // Password strength
        const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;
        if (!passwordPattern.test(password)) {
            document.getElementById("passwordError").textContent = "Password must have uppercase, lowercase, number, special char, min 6";
            valid = false;
        }

        // Message
        if (message.length === 0) {
            document.getElementById("messageError").textContent = "Message cannot be empty";
            valid = false;
        }

        // Gender
        if (!gender) {
            document.getElementById("genderError").textContent = "Select gender";
            valid = false;
        }

        if (!valid) return;

        // If valid, append to submissions list dynamically
        const li = document.createElement("li");
        li.textContent = `Name: ${username}, Email: ${email}, Age: ${age}, Gender: ${gender.value}, Message: ${message}`;
        submissionsList.prepend(li); // latest on top

        // Reset form
        form.reset();
    });

    // Smooth scrolling for navbar links
    document.querySelectorAll('a.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            target.scrollIntoView({ behavior: 'smooth' });
        });
    });

});
