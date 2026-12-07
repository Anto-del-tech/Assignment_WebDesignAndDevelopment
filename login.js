
let loginForm = document.getElementById("loginForm");
let usernameInput = document.getElementById("username");
let passwordInput = document.getElementById("password");
let errorMessage = document.getElementById("errorMessage");

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // 1. Get user input
    let username = usernameInput.value.trim();
    let password = passwordInput.value.trim();

    // 2. Check empty fields
    if (username === "" || password === "") {
        errorMessage.innerHTML = "Please enter your username and password";
        return;
    }

    // 3. Get registered users from localStorage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // 4. Find an account matching the username and password
    let user = users.find((u) =>
        u.username === username && u.password === password
    );

    // 5. Check whether the account exists
    if (!user) {
        errorMessage.innerHTML = "Incorrect username or password";
        return;
    }

    // 6. Save the current login session
    sessionStorage.setItem("currentUser", username);

    // 7. Get the user's existing avatar
    sessionStorage.setItem("currentAvatar", user.avatar || "");

    // 8. Redirect to avatar customization
    location.assign("/Asignment/avatar.html");

});
