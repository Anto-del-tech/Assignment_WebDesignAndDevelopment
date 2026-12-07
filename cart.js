
// =========================
// GET HTML ELEMENTS
// =========================

let cartItems = document.getElementById("cartItems");
let cartSummary = document.getElementById("cartSummary");
let cartTotal = document.getElementById("cartTotal");


// =========================
// GET CART DATA
// =========================

let cart = JSON.parse(localStorage.getItem("cart")) || [];


// =========================
// SAVE CART
// =========================

function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

}


// =========================
// DISPLAY CART
// =========================

function displayCart() {

    cartItems.innerHTML = "";

    // Remove unavailable products
    cart = cart.filter(function (item) {
        return products.some(function (product) {
            return product.id === item.id;
        });
    });

    saveCart();

    // Check if the cart is empty
    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="cart-page-empty">

                <h2>Your cart is empty</h2>

                <p>Find a plushie to cuddle with!</p>

                <a href="/Asignment/product.html"
                    class="continue-shopping-btn">
                    Continue Shopping
                </a>

            </div>
        `;

        cartSummary.hidden = true;

        return;
    }

    // Show cart summary
    cartSummary.hidden = false;

    let total = 0;

    // Cart table heading
    cartItems.innerHTML = `
        <div class="cart-table-heading">

            <span>PRODUCT</span>
            <span>QUANTITY</span>
            <span>TOTAL</span>

        </div>
    `;

    // Display each product
    cart.forEach(function (item) {

        // Find product information
        let product = products.find(function (p) {
            return p.id === item.id;
        });

        // Calculate product subtotal
        let subtotal = product.price * item.qty;

        total += subtotal;

        // Create cart row
        let row = document.createElement("div");
        row.className = "cart-row";

        row.innerHTML = `
            <div class="cart-product">

                <img
                    src="${product.images[0]}"
                    alt="${product.name}"
                    class="cart-product-image"
                >

                <div class="cart-product-info">

                    <h3>${product.name}</h3>

                    <p>$${product.price.toFixed(2)}</p>

                    <button class="remove-item"
                        onclick="removeItem('${item.id}')">
                        Remove
                    </button>

                </div>

            </div>

            <div class="cart-quantity">

                <button
                    onclick="decreaseQuantity('${item.id}')">
                    -
                </button>

                <span>${item.qty}</span>

                <button
                    onclick="increaseQuantity('${item.id}')">
                    +
                </button>

            </div>

            <div class="cart-subtotal">
                $${subtotal.toFixed(2)}
            </div>
        `;

        cartItems.appendChild(row);

    });

    // Display total price
    cartTotal.textContent = "$" + total.toFixed(2);

}


// =========================
// INCREASE QUANTITY
// =========================

function increaseQuantity(id) {
    let item = cart.find(function (item) {
        return item.id === id;
    });
    if (item) {
        item.qty++;
        saveCart();
        displayCart();
    }
}

function decreaseQuantity(id) {
    let item = cart.find(function (item) {
        return item.id === id;
    });
    if (item) {
        if (item.qty > 1) {
            item.qty--;
        } else {
            removeItem(id);
            return;
        }
        saveCart();
        displayCart();
    }
}

function removeItem(id) {
    cart = cart.filter(function (item) {
        return item.id !== id;
    });
    saveCart();
    displayCart();

}
displayCart();

let checkoutButton = document.getElementById("checkoutButton");
checkoutButton.addEventListener("click", function () {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    location.assign("/Asignment/checkout.html");

});