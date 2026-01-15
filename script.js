function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    // Simple demo login
    if (user === "admin" && pass === "1234") {
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("error").innerText = "Invalid login!";
    }
}

function logout() {
    window.location.href = "index.html";
}
