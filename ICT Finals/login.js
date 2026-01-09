document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const ADMIN_ID = "admin";
    const ADMIN_PASSWORD = "12345";

    const id = document.getElementById("admin-id").value;
    const password = document.getElementById("admin-password").value;

    if (id === ADMIN_ID && password === ADMIN_PASSWORD) {
        localStorage.setItem("adminLoggedIn", "true");
        window.location.href = "index.html"; 
    } else {
        document.getElementById("login-error").textContent =
            "Invalid Admin ID or Password!";
    }
});
