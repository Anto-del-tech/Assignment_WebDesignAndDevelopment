
// =========================
// USER AVATAR
// =========================

let currentAvatar = sessionStorage.getItem("currentAvatar");

let profileAvatar = document.getElementById("profileAvatar");
let avatarFallback = document.getElementById("avatarFallback");

if (currentAvatar) {

    profileAvatar.src = currentAvatar;
    profileAvatar.style.display = "block";
    avatarFallback.style.display = "none";

} else {

    profileAvatar.style.display = "none";
    avatarFallback.style.display = "flex";

}


// =========================
// DISPLAY USERNAME
// =========================

let currentUser = sessionStorage.getItem("currentUser");

let usernameDisplay = document.getElementById("usernameDisplay");
let greetingUsername = document.getElementById("greetingUsername");

usernameDisplay.textContent = currentUser || "Guest";

greetingUsername.textContent =
    "HELLO, " + (currentUser || "GUEST").toUpperCase();


// =========================
// LOGOUT
// =========================

let logoutButton = document.getElementById("logoutButton");

logoutButton.addEventListener("click", function () {

    sessionStorage.removeItem("currentUser");
    sessionStorage.removeItem("currentAvatar");

    location.assign("/Asignment/login.html");

});


// =========================
// SHOPPING CART
// =========================

let cartButton = document.getElementById("cartButton");

cartButton.addEventListener("click", function () {

    location.assign("/Asignment/cart.html");

});


// =========================
// HIDE HEADER ON SCROLL
// =========================

let storeHeader = document.querySelector(".store-header");

let lastScrollY = window.scrollY;

window.addEventListener("scroll", function () {

    let currentScrollY = window.scrollY;

    if (currentScrollY <= 10) {

        storeHeader.classList.remove("header-hidden");

    } else if (currentScrollY > lastScrollY) {

        storeHeader.classList.add("header-hidden");

    } else if (currentScrollY < lastScrollY) {

        storeHeader.classList.remove("header-hidden");

    }

    lastScrollY = currentScrollY;

});


// =========================
// HEADER SEARCH
// =========================

let headerSearch = document.getElementById("headerSearch");
let searchButton = document.getElementById("searchButton");

function searchFromHeader() {

    let keyword = headerSearch.value.trim();

    location.assign(
        "/Asignment/product.html?search=" +
        encodeURIComponent(keyword)
    );

}

searchButton.addEventListener("click", searchFromHeader);

headerSearch.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        searchFromHeader();

    }

});


// =========================
// NAME PREFIXES
// =========================

const personalityNames = {
    cute: [
        "Mochi", "Peachy", "Bubbles", "Cookie",
        "Pudding", "Button", "Puffy", "Sprinkle",
        "Berry", "Jelly"
    ],

    sleepy: [
        "Dreamy", "Cloud", "Moon", "Sleepy",
        "Snuggle", "Pillow", "Twinkle", "Drowsy",
        "Midnight", "Dozy"
    ],

    funny: [
        "Pickle", "Noodle", "Wiggle", "Goofy",
        "Potato", "Waffle", "Boop", "Giggles",
        "Bouncy", "Silly"
    ],

    sweet: [
        "Honey", "Sugar", "Candy", "Caramel",
        "Cupcake", "Vanilla", "Marshmallow",
        "Chocolate", "Toffee", "Cinnamon"
    ],

    adventurous: [
        "Rocket", "Scout", "Captain", "Comet",
        "Stormy", "Dash", "Sparky", "Sunny",
        "Cosmo", "Astro"
    ]
};


// =========================
// NAME SUFFIXES
// =========================

const plushieNames = {
    bear: ["Bear", "Teddy", "Cub", "Paws", "Cuddle"],

    bunny: ["Bun", "Bunny", "Hop", "Fluff", "Cotton"],

    cat: ["Kitty", "Whiskers", "Paws", "Meow", "Purr"],

    dog: ["Pup", "Doggo", "Woof", "Buddy", "Paws"],

    dinosaur: ["Rex", "Dino", "Chomp", "Saurus", "Roar"],

    other: ["Bean", "Boo", "Buddy", "Fluff", "Star"]
};


// =========================
// NAME TITLES
// =========================

const nameTitles = [
    "Mr.", "Mrs.", "Miss", "Sir", "Lady",
    "Doctor", "Professor", "Captain", "King", "Queen"
];


// =========================
// MIDDLE NAMES
// =========================

const middleNames = [
    "J.", "Wiggles", "Snowball", "Cotton",
    "Fluffy", "Bubbles", "Snuggles", "Cookie",
    "Sparkles", "Marshmallow"
];


// =========================
// GIRL NAMES
// =========================

const girlNames = [
    "Princess", "Coco", "Gummy Bear", "Lucky",
    "Polly", "Luna", "Daisy", "Rosie",
    "Bella", "Lily"
];


// =========================
// BOY NAMES
// =========================

const boyNames = [
    "Paddington", "Buzz", "Winnie", "Bam-Bam",
    "Waffles", "Charlie", "Oliver", "Teddy",
    "Max", "Leo"
];

// =========================
// GENERATOR ELEMENTS
// =========================

let generatorForm = document.getElementById("generatorForm");
let personality = document.getElementById("personality");
let nameStyle = document.getElementById("nameStyle");

let generatorResult = document.getElementById("generatorResult");
let generatedName = document.getElementById("generatedName");
let generatorMessage = document.getElementById("generatorMessage");

let currentName = "";


// =========================
// GET RANDOM ITEM
// =========================

function getRandomItem(array) {

    let randomIndex = Math.floor(Math.random() * array.length);

    return array[randomIndex];

}


// =========================
// GENERATE NAME
// =========================

generatorForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let selectedType = document.querySelector(
        'input[name="plushieType"]:checked'
    ).value;

    let selectedPersonality = personality.value;

    let selectedStyle = nameStyle.value;


    // Random personality
    if (selectedPersonality === "random") {

        selectedPersonality = getRandomItem(
            Object.keys(personalityNames)
        );

    }


    let newName;

    do {

        let firstName = getRandomItem(
            personalityNames[selectedPersonality]
        );

        let lastName = getRandomItem(
            plushieNames[selectedType]
        );


        // Generate name based on selected style
        switch (selectedStyle) {

            case "title":

                newName = getRandomItem(nameTitles)
                    + " " + firstName
                    + " " + lastName;

                break;


            case "multiple":

                newName = firstName
                    + " " + getRandomItem(middleNames)
                    + " " + lastName;

                break;


            case "girl":

                newName = getRandomItem(girlNames);

                break;


            case "boy":

                newName = getRandomItem(boyNames);

                break;


            default:

                newName = firstName + " " + lastName;

        }

    } while (newName === currentName);


    // Display generated name
    currentName = newName;

    generatedName.textContent = currentName;

    generatorMessage.textContent = "";

    generatorResult.hidden = false;


    // Restart animation
    generatorResult.classList.remove("name-animation");

    void generatorResult.offsetWidth;

    generatorResult.classList.add("name-animation");

});

// =========================
// SAVED NAMES
// =========================

let saveNameButton = document.getElementById("saveNameButton");
let savedNamesList = document.getElementById("savedNamesList");

let savedNames =
    JSON.parse(localStorage.getItem("savedPlushieNames")) || [];


// =========================
// SAVE NAME
// =========================

saveNameButton.addEventListener("click", function () {

    if (currentName === "") {
        return;
    }

    if (savedNames.includes(currentName)) {

        generatorMessage.textContent =
            "This name is already saved!";

        return;

    }

    savedNames.push(currentName);

    saveNamesToStorage();

    displaySavedNames();

    generatorMessage.textContent =
        "Name saved successfully! ♡";

});


// =========================
// SAVE TO LOCAL STORAGE
// =========================

function saveNamesToStorage() {

    localStorage.setItem(
        "savedPlushieNames",
        JSON.stringify(savedNames)
    );

}


// =========================
// DISPLAY SAVED NAMES
// =========================

function displaySavedNames() {

    savedNamesList.innerHTML = "";

    if (savedNames.length === 0) {

        savedNamesList.innerHTML = `
            <p class="empty-names">
                You haven't saved any names yet.
            </p>
        `;

        return;

    }

    savedNames.forEach(function (name, index) {

        let item = document.createElement("div");

        item.className = "saved-name-item";


        let nameText = document.createElement("span");

        nameText.textContent = name;


        let removeButton = document.createElement("button");

        removeButton.className = "remove-name";

        removeButton.textContent = "Remove";


        removeButton.addEventListener("click", function () {

            removeName(index);

        });


        item.appendChild(nameText);

        item.appendChild(removeButton);

        savedNamesList.appendChild(item);

    });

}


// =========================
// REMOVE SAVED NAME
// =========================

function removeName(index) {

    savedNames.splice(index, 1);

    saveNamesToStorage();

    displaySavedNames();

}


// =========================
// INITIALIZE SAVED NAMES
// =========================

displaySavedNames();

// =========================
// COPY GENERATED NAME
// =========================

let copyNameButton = document.getElementById("copyNameButton");

copyNameButton.addEventListener("click", async function () {

    if (currentName === "") {
        return;
    }

    try {

        await navigator.clipboard.writeText(currentName);

        generatorMessage.textContent =
            "Name copied to clipboard!";

    } catch (error) {

        generatorMessage.textContent =
            "Unable to copy the name.";

    }

});
