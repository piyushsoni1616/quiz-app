function login_page() {
    let login_email = document.getElementById("user-name").value.trim();
    let login_password = document.getElementById("password").value.trim();

    let users = JSON.parse(localStorage.getItem("users")) || []; // Ensure users is an array

    let foundUser = users.find(user => user.email === login_email && user.password === login_password);

    // let message = foundUser ? "Login successful! Redirecting..." : "Invalid email or password!";

    // alert(message);

    if (foundUser) {
        console.log("Login Successful:", foundUser);
        // Redirect user if necessary
        window.location.href = "welcome.html";  // Example redirect
    } else {
        console.log("Invalid login attempt");
    }
}

document.getElementById("login-button").addEventListener("click", login_page);  
