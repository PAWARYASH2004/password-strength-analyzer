const passwordInput = document.getElementById("password");

passwordInput.addEventListener("input", analyzePassword);

function analyzePassword() {

    let password = passwordInput.value;

    let score = 0;
    let suggestions = [];

    // Length Check
    if(password.length >= 8)
        score++;
    else
        suggestions.push("Use at least 8 characters");

    // Uppercase Check
    if(/[A-Z]/.test(password))
        score++;
    else
        suggestions.push("Add uppercase letters");

    // Lowercase Check
    if(/[a-z]/.test(password))
        score++;
    else
        suggestions.push("Add lowercase letters");

    // Number Check
    if(/[0-9]/.test(password))
        score++;
    else
        suggestions.push("Add numbers");

    // Special Character Check
    if(/[^A-Za-z0-9]/.test(password))
        score++;
    else
        suggestions.push("Add special characters");

    updateUI(score, suggestions);
}

function updateUI(score, suggestions) {

    const bar = document.getElementById("strength-bar");
    const text = document.getElementById("strength-text");
    const suggestionList = document.getElementById("suggestions");

    let width = score * 20;

    bar.style.width = width + "%";

    if(score <= 2) {
        bar.style.background = "red";
        text.innerText = "Weak";
    }
    else if(score <= 4) {
        bar.style.background = "orange";
        text.innerText = "Medium";
    }
    else {
        bar.style.background = "green";
        text.innerText = "Strong";
    }

    suggestionList.innerHTML = "";

    suggestions.forEach(item => {
        let li = document.createElement("li");
        li.innerText = item;
        suggestionList.appendChild(li);
    });
}
function togglePassword() {

    const input = document.getElementById("password");

    if(input.type === "password")
        input.type = "text";
    else
        input.type = "password";
}
function generatePassword() {

    const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

    let password = "";

    for(let i = 0; i < 16; i++) {
        password += chars.charAt(
            Math.floor(Math.random() * chars.length)
        );
    }

    document.getElementById("password").value = password;

    analyzePassword();
}

async function backendCheck(password) {

    const response = await fetch(
        "http://localhost:5000/check-password",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({password})
        }
    );

    const data = await response.json();

    console.log(data);
}
