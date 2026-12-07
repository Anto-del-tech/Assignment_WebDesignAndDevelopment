let avatarInput = document.getElementById("avatarInput");
let avatarPreview = document.getElementById("avatarPreview");
let defaultAvatar = document.getElementById("defaultAvatar");

let saveButton = document.getElementById("saveAvatar");
let skipButton = document.getElementById("skipAvatar");
let errorMessage = document.getElementById("errorMessage");

let selectedAvatar = "";

// Get the currently logged-in user
let currentUser = sessionStorage.getItem("currentUser");

if (!currentUser) {
    location.assign("/Asignment/login.html");
}


// Preview the selected image
avatarInput.addEventListener("change", function () {

    let file = avatarInput.files[0];

    if (!file) {
        return;
    }

    errorMessage.textContent = "";

    // Check file type
    if (!file.type.startsWith("image/")) {
        errorMessage.textContent = "Please select an image.";
        avatarInput.value = "";
        return;
    }

    // Check file size (2 MB)
    if (file.size > 2 * 1024 * 1024) {
        errorMessage.textContent = "Image must be smaller than 2 MB.";
        avatarInput.value = "";
        return;
    }

    // Convert image to Base64
    let reader = new FileReader();

    reader.onload = function () {

        selectedAvatar = reader.result;

        avatarPreview.src = selectedAvatar;
        avatarPreview.style.display = "block";

        defaultAvatar.style.display = "none";
    };

    reader.readAsDataURL(file);
});


// Save avatar
saveButton.addEventListener("click", function () {

    if (!selectedAvatar) {
        errorMessage.textContent = "Please choose an image first.";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Find the current account
    let user = users.find(function (u) {
        return u.username === currentUser;
    });

    if (user) {
        user.avatar = selectedAvatar;

        localStorage.setItem("users", JSON.stringify(users));

        sessionStorage.setItem("currentAvatar", selectedAvatar);

        location.assign("/Asignment/main_page.html");
    }
});


// Skip avatar customization
skipButton.addEventListener("click", function () {

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(function (u) {
        return u.username === currentUser;
    });

    let avatar = user ? user.avatar || "" : "";

    sessionStorage.setItem("currentAvatar", avatar);

    location.assign("/Asignment/main_page.html");
});