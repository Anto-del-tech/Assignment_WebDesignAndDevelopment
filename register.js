let registerform = document.getElementById("registerForm");
let usernameInput = document.getElementById("username");
let passwordInput = document.getElementById("password");
let confirmInput = document.getElementById("confirmPassword");
let errorMessage = document.getElementById("errorMessage");

registerform.addEventListener("submit", function (event) {
    event.preventDefault();

    let username = usernameInput.value.trim();
    let password = passwordInput.value.trim();
    let confirmPassword = confirmInput.value.trim();
    // 1. Kiểm tra dữ liệu nhập
    if (username === "" || password === "") {
        errorMessage.innerHTML = "Hãy nhập tên đăng nhập và mật khẩu";
        return;
    }
    if (password.length < 6) {
        errorMessage.innerHTML = "Mật khẩu phải có ít nhất 6 ký tự";
        return;
    }
    if (password !== confirmPassword) {
        errorMessage.innerHTML = "Hai lần nhập mật khẩu không giống nhau";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let existingUser = users.find((u) => u.username === username);
    if (existingUser) {
        errorMessage.innerHTML = "Tên đăng nhập đã tồn tại";
        return;
    }
    users.push({
        username: username,
        password: password,
        avatar: ""
    });

    localStorage.setItem("users", JSON.stringify(users));
    sessionStorage.setItem("currentUser", username);
    sessionStorage.setItem("currentAvatar", "");
    location.assign("/Asignment/avatar.html");
});