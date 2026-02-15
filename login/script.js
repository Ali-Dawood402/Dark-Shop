function signUp() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var age = document.getElementById("age").value;
    var password = document.getElementById("password").value;

    var nameError = emailError = ageError = passwordError = "";
    if (name.length <= 3) nameError = "Name must be more than 3 characters";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) emailError = "Invalid email format";
    if (age <= 18) ageError = "Age must be greater than 18";
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}/.test(password)) {
        passwordError = "Password must contain uppercase, lowercase, number, special character and be >8 chars";
    }

    document.getElementById("nameError").innerText = nameError;
    document.getElementById("emailError").innerText = emailError;
    document.getElementById("ageError").innerText = ageError;
    document.getElementById("passwordError").innerText = passwordError;

    if (!nameError && !emailError && !ageError && !passwordError) {
        localStorage.setItem("user", JSON.stringify({ email, password }));
        alert("Sign up successful! Redirecting to login...");
        document.getElementById("signupContainer").style.display = "none";
        document.getElementById("loginContainer").style.display = "block";
    }
}

function login() {
    var email = document.getElementById("loginEmail").value;
    var password = document.getElementById("loginPassword").value;
    var user = JSON.parse(localStorage.getItem("user"));

    if (user && user.email === email && user.password === password) {
        alert("Login successful!");
        window.location.href = "..\\index.html";
    } else {
        document.getElementById("loginError").innerText = "Invalid email or password";
    }
}