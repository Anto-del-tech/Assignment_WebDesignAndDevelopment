
// =========================
// GET CART DATA
// =========================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let checkoutItems = document.getElementById("checkoutItems");
let checkoutTotal = document.getElementById("checkoutTotal");

let checkoutForm = document.getElementById("checkoutForm");
let checkoutError = document.getElementById("checkoutError");

let paymentSuccess = document.getElementById("paymentSuccess");

let payButton = document.querySelector(".pay-button");

let total = 0;
let validItemCount = 0;


// =========================
// DISPLAY CHECKOUT PRODUCTS
// =========================

function displayCheckoutItems() {

    checkoutItems.innerHTML = "";

    total = 0;
    validItemCount = 0;

    cart.forEach(function (item) {

        // Find product by ID
        let product = products.find(function (p) {

            return p.id === item.id;

        });

        if (!product || item.qty <= 0) return;

        // Calculate product total
        let itemTotal = product.price * item.qty;

        total += itemTotal;
        validItemCount++;

        // Create product item
        let checkoutItem = document.createElement("div");

        checkoutItem.className = "checkout-item";

        checkoutItem.innerHTML = `
            <img src="${product.images[0]}" alt="${product.name}">

            <div class="checkout-item-info">

                <h3>${product.name}</h3>

                <p>Quantity: ${item.qty}</p>

            </div>

            <p class="checkout-item-price">
                $${itemTotal.toFixed(2)}
            </p>
        `;

        checkoutItems.appendChild(checkoutItem);

    });

    // Display total
    checkoutTotal.textContent = "$" + total.toFixed(2);

    // Check empty cart
    if (validItemCount === 0) {

        checkoutItems.textContent = "Your cart is empty!";

        payButton.disabled = true;

    } else {

        payButton.disabled = false;

    }

}


// =========================
// PAYMENT FUNCTION
// =========================

checkoutForm.addEventListener("submit", function (event) {

    event.preventDefault();

    checkoutError.textContent = "";

    // Get customer information
    let email = document.getElementById("email").value.trim();

    let firstName = document.getElementById("firstName").value.trim();

    let lastName = document.getElementById("lastName").value.trim();

    let phone = document.getElementById("phone").value.trim();

    let address = document.getElementById("address").value.trim();

    let city = document.getElementById("city").value.trim();

    let payment = document.querySelector(
        'input[name="payment"]:checked'
    ).value;


    // =========================
    // VALIDATION
    // =========================

    if (
        email === "" ||
        firstName === "" ||
        lastName === "" ||
        phone === "" ||
        address === "" ||
        city === ""
    ) {

        checkoutError.textContent =
            "Please complete all required fields.";

        return;

    }

    // Validate phone number
    let phoneRegex = /^\+?[0-9]{9,15}$/;

    if (!phoneRegex.test(phone)) {

        checkoutError.textContent =
            "Please enter a valid phone number.";

        return;

    }

    // Check cart
    if (validItemCount === 0) {

        checkoutError.textContent = "Your cart is empty!";

        return;

    }


    // =========================
    // SIMULATED PAYMENT
    // =========================

    payButton.disabled = true;

    payButton.textContent = "Processing...";

    setTimeout(function () {

        // Clear shopping cart
        localStorage.removeItem("cart");

        cart = [];

        // Hide checkout form
        checkoutForm.hidden = true;

        // Show success message
        paymentSuccess.hidden = false;

        // Hide Back to Cart link
        document.querySelector(".back-to-cart").hidden = true;

        // Scroll to top
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1000);

});


// =========================
// INITIALIZE CHECKOUT PAGE
// =========================

displayCheckoutItems();
