const form = document.getElementById("login-form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("password").value.trim();

    if (!storedUser) {
        alert("No user found. Please signup first.");
        return;
    }

    if (email === storedUser.email && pass === storedUser.password) {
        localStorage.setItem("isLoggedIn", "true");
        alert("Login successful!");
        window.location.href = "todos.html";
    } else {
        alert("Invalid credentials!");
    }
});
