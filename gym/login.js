const loginForm = document.getElementById("loginForm");
const errorMsg = document.getElementById("error");

// Default credentials
const USERNAME = "admin";
const PASSWORD = "1234";

loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const enteredUser = document.getElementById("username").value;
    const enteredPass = document.getElementById("password").value;

    if (enteredUser === USERNAME && enteredPass === PASSWORD) {
        localStorage.setItem("isLoggedIn", "true");
        window.location.href = "customers.html";
    } else {
        errorMsg.textContent = "Invalid username or password!";
    }
});
