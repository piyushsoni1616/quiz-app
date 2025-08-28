function signup(){
    let fullname = document.getElementById("user-name").value.trim();
    let email = document.getElementById("user-email").value.trim();
    let password = document.getElementById("user-password").value.trim();
    let checbox = document.getElementById("checkbox");

    if(fullname == "" || email == "" || password == ""){
        alert("Enter your details");
        return ;
    }
    let newUser = { name: fullname, email:email,password:password};

    if(!email.endsWith("@gmail.com")){
        alert("enter valid email")
        return;
    }
    if(!checbox.checked){
        alert("please accept the terms")
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let usernameExists = users.some(user => user.name == fullname);
    if (usernameExists) {
        alert("Username already taken, choose a different one.");
        return;
    }
    
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    window.location.href = "login.html";
    alert("user add successfully")

    console.log("User signed up successfully:", newUser);
}







let button = document.getElementById("login-button")
button.addEventListener("click", signup);




