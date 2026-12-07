
// =========================
// GET HTML ELEMENTS
// =========================

let contactForm = document.getElementById("contactForm");

let firstNameInput = document.getElementById("firstName");
let lastNameInput = document.getElementById("lastName");
let emailInput = document.getElementById("email");
let subjectInput = document.getElementById("subject");
let messageInput = document.getElementById("message");

let contactError = document.getElementById("contactError");
let contactSuccess = document.getElementById("contactSuccess");


// =========================
// CONTACT FORM SUBMISSION
// =========================

contactForm.addEventListener("submit", function (event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get input values
    let firstName = firstNameInput.value.trim();
    let lastName = lastNameInput.value.trim();
    let email = emailInput.value.trim();
    let subject = subjectInput.value;
    let message = messageInput.value.trim();

    // Clear previous messages
    contactError.textContent = "";
    contactSuccess.textContent = "";


    // =========================
    // VALIDATE EMPTY FIELDS
    // =========================

    if (
        firstName === "" ||
        lastName === "" ||
        email === "" ||
        subject === "" ||
        message === ""
    ) {

        contactError.textContent =
            "Please fill in all required fields.";

        return;

    }


    // =========================
    // VALIDATE EMAIL
    // =========================

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        contactError.textContent =
            "Please enter a valid email address.";

        return;

    }


    // =========================
    // VALIDATE MESSAGE
    // =========================

    if (message.length < 10) {

        contactError.textContent =
            "Your message must contain at least 10 characters.";

        return;

    }


    // =========================
    // GET EXISTING MESSAGES
    // =========================

    let contactMessages =
        JSON.parse(localStorage.getItem("contactMessages")) || [];


    // =========================
    // CREATE NEW MESSAGE
    // =========================

    let newMessage = {

        id: Date.now(),

        firstName: firstName,

        lastName: lastName,

        email: email,

        subject: subject,

        message: message,

        submittedAt: new Date().toISOString()

    };


    // =========================
    // SAVE MESSAGE
    // =========================

    contactMessages.push(newMessage);

    localStorage.setItem(
        "contactMessages",
        JSON.stringify(contactMessages)
    );


    // =========================
    // SUCCESS MESSAGE
    // =========================

    contactSuccess.textContent =
        "Thank you, " + firstName +
        "! Your message has been saved locally. No email was sent.";


    // =========================
    // RESET FORM
    // =========================

    contactForm.reset();

});
