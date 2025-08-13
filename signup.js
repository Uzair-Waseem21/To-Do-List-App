function handleSignup() {
    let username = document.getElementById('name').value;
    let email = document.getElementById('mail').value;
    let pass = document.getElementById('pass').value;

    let users;
    let initialValue = localStorage.getItem("users");

    if (initialValue == null) {
        users = [];
    } else {
        users = JSON.parse(initialValue);
    }

    if (users.find(user => user.Username === username && user.Email==email)) {
        document.getElementById("msg").innerText = "Username or Email already exists";
        document.getElementById("msg").style.color="red";
    } else {
        let user = {
            Username: username,
            Email: email,
            Password: pass,
            tasks: []
        };
        users.push(user);
        localStorage.setItem("users", JSON.stringify(users));
        document.getElementById("successPopup").style.display = "flex";
    }
}
document.getElementById('Signup').addEventListener("click", function (e) {
    e.preventDefault();     // ✅ Prevent form submission
    handleSignup();         // ✅ Now call your function
});
function goToLogin() {
    window.location.href = "login.html";
}


