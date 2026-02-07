document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const errorMsg = document.getElementById("errorMsg");

    // Reset previous styles
    errorMsg.innerText = "";
    username.style.borderColor = "#ccc";
    password.style.borderColor = "#ccc";

    // Check empty fields
    if (username.value.trim() === "" || password.value.trim() === "") {
        errorMsg.innerText = "❌ All fields are required!";
        username.style.borderColor = username.value.trim() === "" ? "#ff4e50" : "#0f0";
        password.style.borderColor = password.value.trim() === "" ? "#ff4e50" : "#0f0";

        alert("❌ Error: Fields cannot be empty!");

        // Hide message after 3 seconds
        setTimeout(() => {
            errorMsg.innerText = "";
        }, 3000);
        return;
    }

    // Demo login credentials
    if (username.value.trim() === "admin" && password.value === "12345") {
        errorMsg.style.color = "#0f0";
        errorMsg.innerText = "✅ Login Successful!";
        alert("✅ Success: Logged in!");

        // Reset form after 2 seconds
        setTimeout(() => {
            errorMsg.innerText = "";
            username.value = "";
            password.value = "";
            username.style.borderColor = "#ccc";
            password.style.borderColor = "#ccc";
        }, 2000);
    } else {
        errorMsg.style.color = "#ff4e50";
        errorMsg.innerText = "❌ Invalid username or password!";
        username.style.borderColor = "#ff4e50";
        password.style.borderColor = "#ff4e50";

        alert("❌ Error: Invalid username or password!");

        // Hide message after 3 seconds
        setTimeout(() => {
            errorMsg.innerText = "";
            username.style.borderColor = "#ccc";
            password.style.borderColor = "#ccc";
        }, 3000);
    }
});

// ===== Password Show/Hide =====
function togglePassword() {
    const password = document.getElementById("password");
    const eye = document.getElementById("eye");

    if (password.type === "password") {
        password.type = "text";
        if (eye) eye.innerText = "🙈";
    } else {
        password.type = "password";
        if (eye) eye.innerText = "👁️";
    }
}
