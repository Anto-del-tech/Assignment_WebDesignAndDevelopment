let logoutButton = document.getElementById("logoutButton");

logoutButton.addEventListener("click", function () {

    // Remove the current logged-in user
    sessionStorage.removeItem("currentUser");

    // Redirect to Login page
    location.assign("/Asignment/login.html");

});