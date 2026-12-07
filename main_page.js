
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
// LOGOUT FUNCTION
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

    // Keep header visible while searching
    if (
        storeHeader.querySelector(".header-search:focus-within") ||
        (searchDropdown && !searchDropdown.hidden)
    ) {

        storeHeader.classList.remove("header-hidden");

        lastScrollY = currentScrollY;

        return;

    }

    // Show header at the top
    if (currentScrollY <= 10) {

        storeHeader.classList.remove("header-hidden");

    }

    // Hide header when scrolling down
    else if (currentScrollY > lastScrollY) {

        storeHeader.classList.add("header-hidden");

    }

    // Show header when scrolling up
    else if (currentScrollY < lastScrollY) {

        storeHeader.classList.remove("header-hidden");

    }

    lastScrollY = currentScrollY;

});


// =========================
// PRODUCT ELEMENTS
// =========================

let productList = document.getElementById("productList");
let productTitle = document.getElementById("productTitle");
let productSubtitle = document.getElementById("productSubtitle");


// =========================
// DISPLAY PRODUCTS
// =========================

function displayProducts(productArray) {

    // Clear existing products
    productList.innerHTML = "";

    // Check whether products exist
    if (productArray.length === 0) {

        productList.innerHTML = `
            <p class="no-results">
                No plushies found.
            </p>
        `;

        return;

    }

    // Create a card for each product
    productArray.forEach(function (product) {

        let card = document.createElement("div");

        card.className = "product-card";
        card.id = "product-" + product.id;

        card.innerHTML = `
            <div class="product-image-container">

                <img
                    src="${product.images[0]}"
                    alt="${product.name}"
                    class="product-image"
                >

            </div>

            <div class="product-info">

                <h3 class="product-name">
                    ${product.name}
                </h3>

                <p class="product-price">
                    $${product.price.toFixed(2)}
                </p>

                <button class="add-to-cart"
                    onclick="addToCart('${product.id}')">
                    ADD TO CART
                </button>

            </div>
        `;

        productList.appendChild(card);

    });

    // Reset carousel position
    productList.scrollLeft = 0;

}


// =========================
// SEARCH ELEMENTS
// =========================

let headerSearch = document.getElementById("headerSearch");
let searchButton = document.getElementById("searchButton");

let clearSearch = document.getElementById("clearSearch");
let searchDropdown = document.getElementById("searchDropdown");

let suggestionList = document.getElementById("suggestionList");
let searchProductList = document.getElementById("searchProductList");

let searchNoResults = document.getElementById("searchNoResults");
let viewSearchResults = document.getElementById("viewSearchResults");

let searchContent =
    searchDropdown?.querySelector(".search-dropdown-content");


// Check whether all search elements exist
let searchReady = [
    headerSearch,
    searchButton,
    clearSearch,
    searchDropdown,
    suggestionList,
    searchProductList,
    searchNoResults,
    viewSearchResults
].every(Boolean);


// =========================
// CLOSE SEARCH DROPDOWN
// =========================

function closeSearchDropdown() {

    if (searchDropdown) {

        searchDropdown.hidden = true;

    }

    if (headerSearch) {

        headerSearch.setAttribute("aria-expanded", "false");

    }

}


// =========================
// RESET SEARCH
// =========================

function resetSearch() {

    if (headerSearch) {

        headerSearch.value = "";

    }

    if (clearSearch) {

        clearSearch.hidden = true;

    }

    if (suggestionList) {

        suggestionList.innerHTML = "";

    }

    if (searchProductList) {

        searchProductList.innerHTML = "";

    }

    closeSearchDropdown();

}


// =========================
// RESTORE ORIGINAL PRODUCTS
// =========================

function restoreProducts() {

    productTitle.textContent = "Best Sellers";

    productSubtitle.textContent =
        "Our most popular plushies";

    displayProducts(products);

}


// =========================
// FIND MATCHING PRODUCTS
// =========================

function getMatchingProducts(keyword) {

    keyword = keyword.toLowerCase().trim();

    // Return all products when search is empty
    if (keyword === "") {

        return products;

    }

    // Split keyword into individual words
    let words = keyword.split(/\s+/);

    return products.filter(function (product) {

        let searchableText = (
            product.name + " " +
            (product.category || "") + " " +
            (product.type || "") + " " +
            (product.series || "")
        ).toLowerCase();

        return words.every(function (word) {

            return searchableText.includes(word);

        });

    });

}


// =========================
// DISPLAY LIVE SEARCH
// =========================

function displayLiveSearch() {

    // Stop if required HTML elements are missing
    if (!searchReady) return;

    let keyword = headerSearch.value.trim();

    // Clear previous search results
    suggestionList.innerHTML = "";
    searchProductList.innerHTML = "";

    // Show or hide clear button
    clearSearch.hidden = headerSearch.value === "";

    // Hide dropdown if input is empty
    if (keyword === "") {

        closeSearchDropdown();

        return;

    }

    // Find matching products
    let matchingProducts = getMatchingProducts(keyword);

    // Show search dropdown
    searchDropdown.hidden = false;

    headerSearch.setAttribute("aria-expanded", "true");

    // Keep header visible
    storeHeader.classList.remove("header-hidden");

    // Hide columns if no products are found
    if (searchContent) {

        searchContent.hidden = matchingProducts.length === 0;

    }

    // Check whether matching products exist
    if (matchingProducts.length === 0) {

        searchNoResults.hidden = false;
        viewSearchResults.hidden = true;

        return;

    }

    searchNoResults.hidden = true;
    viewSearchResults.hidden = false;


    // =========================
    // SEARCH SUGGESTIONS
    // =========================

    // Display maximum of 7 suggestions
    matchingProducts.slice(0, 7).forEach(function (product) {

        let suggestion = document.createElement("button");

        suggestion.type = "button";
        suggestion.className = "suggestion-item";

        suggestion.textContent = product.name;

        // Select suggestion
        suggestion.addEventListener("click", function () {

            headerSearch.value = product.name;

            searchFromHeader();

        });

        suggestionList.appendChild(suggestion);

    });


    // =========================
    // PRODUCT PREVIEWS
    // =========================

    // Display maximum of 4 product previews
    matchingProducts.slice(0, 4).forEach(function (product) {

        let productItem = document.createElement("button");

        productItem.type = "button";
        productItem.className = "search-product-item";


        // Product image
        let productImage = document.createElement("img");

        productImage.src = product.images[0];
        productImage.alt = product.name;


        // Product information
        let productInfo = document.createElement("div");

        productInfo.className = "search-product-info";


        // Product name
        let productName = document.createElement("p");

        productName.className = "search-product-name";
        productName.textContent = product.name;


        // Product price
        let productPrice = document.createElement("p");

        productPrice.className = "search-product-price";

        productPrice.textContent =
            "$" + product.price.toFixed(2);


        // Add name and price to product information
        productInfo.appendChild(productName);
        productInfo.appendChild(productPrice);


        // Add image and information to product item
        productItem.appendChild(productImage);
        productItem.appendChild(productInfo);


        // Select product preview
        productItem.addEventListener("click", function () {

            headerSearch.value = product.name;

            searchFromHeader();

        });


        // Display product preview
        searchProductList.appendChild(productItem);

    });


    // Update View All Results button
    viewSearchResults.textContent =
        "View All " + matchingProducts.length + " Results →";

}


// =========================
// SEARCH PRODUCTS
// =========================

function searchFromHeader() {

    let keyword = headerSearch.value.trim();

    let matchingProducts = getMatchingProducts(keyword);

    // Change product section heading
    if (keyword === "") {

        productTitle.textContent = "Best Sellers";

        productSubtitle.textContent =
            "Our most popular plushies";

    } else {

        productTitle.textContent = "Search Results";

        productSubtitle.textContent =
            matchingProducts.length + " plushies found";

    }

    // Display matching products
    displayProducts(matchingProducts);

    // Close search dropdown
    closeSearchDropdown();

    clearSearch.hidden = headerSearch.value === "";

    // Remove focus from search controls
    if (document.activeElement.closest(".header-search")) {

        document.activeElement.blur();

    }

    // Scroll to product section
    document.getElementById("products").scrollIntoView({

        behavior: "smooth"

    });

}


// =========================
// SEARCH EVENTS
// =========================

if (searchReady) {

    headerSearch.setAttribute("aria-controls", "searchDropdown");
    headerSearch.setAttribute("aria-expanded", "false");


    // Live search while typing
    headerSearch.addEventListener("input", displayLiveSearch);


    // Display suggestions when focusing on input
    headerSearch.addEventListener("focus", displayLiveSearch);


    // Search using button
    searchButton.addEventListener("click", searchFromHeader);


    // View all matching results
    viewSearchResults.addEventListener("click", searchFromHeader);


    // Search using Enter
    headerSearch.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            event.preventDefault();

            searchFromHeader();

        }

    });


    // Clear search button
    clearSearch.addEventListener("click", function () {

        resetSearch();

        restoreProducts();

        headerSearch.focus();

    });


    // Close dropdown using Escape
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && !searchDropdown.hidden) {

            event.preventDefault();

            headerSearch.focus();

            closeSearchDropdown();

        }

    });


    // Close dropdown when clicking outside
    document.addEventListener("click", function (event) {

        if (!event.target.closest(".header-search")) {

            closeSearchDropdown();

            if (document.activeElement.closest(".header-search")) {

                document.activeElement.blur();

            }

        }

    });


    // Close dropdown when focus leaves search area
    document.querySelector(".header-search")
        .addEventListener("focusout", function (event) {

            if (
                event.relatedTarget &&
                !this.contains(event.relatedTarget)
            ) {

                closeSearchDropdown();

            }

        });

} else {

    console.warn("Live Search: missing required HTML elements.");

}


// =========================
// FILTER PRODUCTS BY CATEGORY
// =========================

let categoryLinks = document.querySelectorAll(
    ".category-nav a[data-category], " +
    ".category-nav a[data-type], " +
    ".category-nav a[data-series]"
);


// Normalize category values
function normalizeFilter(value) {

    return String(value || "").trim().toLowerCase();

}


// Category click events
categoryLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        resetSearch();

        let category = normalizeFilter(link.dataset.category);
        let type = normalizeFilter(link.dataset.type);
        let series = normalizeFilter(link.dataset.series);


        // Filter products
        let filteredProducts = products.filter(function (product) {

            let matchCategory =
                !category ||
                normalizeFilter(product.category) === category;

            let matchType =
                !type ||
                normalizeFilter(product.type) === type;

            let matchSeries =
                !series ||
                normalizeFilter(product.series) === series;

            return matchCategory && matchType && matchSeries;

        });


        // Get category name
        let categoryName =
            link.textContent.replace("⌄", "").trim();


        // Change product section title
        if (series === "live-of-life") {

            productTitle.textContent = "Live of Life Collection";

        } else {

            productTitle.textContent = categoryName;

        }


        // Display number of matching products
        productSubtitle.textContent =
            filteredProducts.length + " plushies found";


        // Display filtered products
        displayProducts(filteredProducts);


        // Scroll to product section
        document.getElementById("products").scrollIntoView({

            behavior: "smooth"

        });

    });

});


// =========================
// ADD TO CART
// =========================

function addToCart(id) {

    // Get existing shopping cart
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check whether product already exists
    let existingItem = cart.find(function (item) {

        return item.id === id;

    });

    // Update quantity or add new product
    if (existingItem) {

        existingItem.qty++;

    } else {

        cart.push({

            id: id,
            qty: 1

        });

    }

    // Save updated shopping cart
    localStorage.setItem("cart", JSON.stringify(cart));

    // Get product card
    let card = document.getElementById("product-" + id);

    // Get Add to Cart button
    let button = card.querySelector(".add-to-cart");

    // Change button text
    button.textContent = "ADDED TO CART ✓";

    // Restore button after 1.5 seconds
    setTimeout(function () {

        button.textContent = "ADD TO CART";

    }, 1500);

}


// =========================
// NEXT PRODUCTS BUTTON
// =========================

let nextProducts = document.getElementById("nextProducts");

nextProducts.addEventListener("click", function () {

    let firstCard = productList.querySelector(".product-card");

    if (firstCard) {

        productList.scrollBy({

            left: firstCard.offsetWidth + 20,
            behavior: "smooth"

        });

    }

});


// =========================
// VIEW ALL PRODUCTS
// =========================

let viewAllButton = document.getElementById("viewAllButton");

viewAllButton.addEventListener("click", function () {

    location.assign("/Asignment/product.html");

});


// =========================
// INITIALIZE MAIN PAGE
// =========================

displayProducts(products);

displayLiveSearch();


// =========================
// FILTER FROM OTHER PAGES
// =========================

let accessibilityParams =
    new URLSearchParams(window.location.search);


// Search from other pages
if (accessibilityParams.has("search")) {

    headerSearch.value =
        accessibilityParams.get("search");

    searchFromHeader();

} else {

    let category =
        normalizeFilter(accessibilityParams.get("category"));

    let type =
        normalizeFilter(accessibilityParams.get("type"));

    let series =
        normalizeFilter(accessibilityParams.get("series"));


    // Check whether category parameters exist
    if (category || type || series) {

        let link = Array.from(categoryLinks).find(function (item) {

            return normalizeFilter(item.dataset.category) === category &&
                normalizeFilter(item.dataset.type) === type &&
                normalizeFilter(item.dataset.series) === series;

        });


        // Apply category filter
        if (link) {

            link.click();

        }

    }

}
