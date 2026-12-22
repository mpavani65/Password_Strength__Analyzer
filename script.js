const passwordInput = document.getElementById("password");
const toggleButton = document.getElementById("toggleButton");
const checkButton = document.getElementById("checkButton");
const generateButton = document.getElementById("generateButton");

const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");
const suggestion = document.getElementById("suggestion");

// Show and Hide Password
toggleButton.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleButton.textContent = "Hide Password";
    } else {
        passwordInput.type = "password";
        toggleButton.textContent = "Show Password";
    }
});

// Check Password Strength
function checkPassword() {
    const password = passwordInput.value;
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (password.length === 0) {
        strengthText.textContent = "Enter your password";
        strengthFill.style.width = "0%";
        suggestion.textContent = "";
        return;
    }

    strengthFill.style.width = (score * 20) + "%";

    if (score <= 2) {
        strengthText.textContent = "Weak Password";
        strengthFill.style.background = "red";
        suggestion.textContent = "Add numbers, capital letters and symbols.";
    } else if (score <= 4) {
        strengthText.textContent = "Medium Password";
        strengthFill.style.background = "orange";
        suggestion.textContent = "Make your password stronger.";
    } else {
        strengthText.textContent = "Strong Password";
        strengthFill.style.background = "green";
        suggestion.textContent = "Your password is strong!";
    }
}

// Check Button
checkButton.addEventListener("click", checkPassword);

// Generate Strong Password
generateButton.addEventListener("click", function () {
    const characters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

    let password = "";

    for (let i = 0; i < 16; i++) {
        password += characters.charAt(
            Math.floor(Math.random() * characters.length)
        );
    }

    passwordInput.value = password;
    passwordInput.type = "text";
    toggleButton.textContent = "Hide Password";

    checkPassword();
    suggestion.textContent = "Strong password generated successfully!";
});

       