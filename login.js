function handleLogin() {
    let email = document.getElementById('mail').value.trim();
    let pass = document.getElementById('pass').value.trim();

    let fetch = localStorage.getItem("users");
    let users = fetch ? JSON.parse(fetch) : [];



    let user = users.find(user => user.Email === email);

    if (!user) {
        // Email doesn't exist
        document.getElementById("loginmsg").style.display = "block";
        document.getElementById("loginmsg").innerHTML = `
    <p style="color: red; margin-bottom: 5px;">No account found with this email.</p>
    <p>Don't have an account? <a href="signup.html">Sign up</a></p>
`;
    } else if (user.Password !== pass) {
        // Password incorrect
        document.getElementById("loginmsg").style.display = "block";
        document.getElementById("loginmsg").innerHTML = `
    <p style="color: red; margin-bottom: 5px;">Incorrect password.</p>
    <p>Don't have an account? <a href="signup.html">Sign up</a></p>
`;
    } else {
        // Login success
        console.log("Login success");
        localStorage.setItem("currentUser", JSON.stringify(user));
        document.getElementById("successPopup").style.display = "flex";
        document.getElementById("loginmsg").style.display = "none";

    }
}

document.getElementById("Loginbtn").addEventListener("click", function (e) {
    e.preventDefault();
    handleLogin();
});
document.getElementById("mail").addEventListener("input", () => {
    document.getElementById("loginmsg").style.display = "none";
});
document.getElementById("pass").addEventListener("input", () => {
    document.getElementById("loginmsg").style.display = "none";
});

function gotask() {
    window.location.href = "task.html";
}

