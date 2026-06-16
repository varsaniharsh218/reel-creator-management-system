// =========================
// Reel Creator Login System
// =========================

const loginForm = document.getElementById("loginForm");
const error = document.getElementById("error");

loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    // Demo Login
    if (username === "harsh" && password === "harsh123") {

        // Login Status Save
        localStorage.setItem("isLoggedIn", "true");

        // Success Message
        error.style.color = "#7CFFB2";
        error.textContent = "✅ Login Successful...";

        // Dashboard Open
        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);

    } else {

        error.style.color = "#FFB4B4";
        error.textContent = "❌ Invalid Username or Password";

    }
});
