
// =========================
// USER PROFILE
// =========================

let currentAvatar = sessionStorage.getItem("currentAvatar");
let currentUser = sessionStorage.getItem("currentUser");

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
// PRODUCT ELEMENTS
// =========================

let productList = document.getElementById("productList");
let productTitle = document.getElementById("productTitle");
let productSubtitle = document.getElementById("productSubtitle");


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


// Check whether search elements exist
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

}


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
// RESTORE ALL PRODUCTS
// =========================

function restoreProducts() {

    productTitle.textContent = "All Plushies";

    productSubtitle.textContent =
        "Explore our plushie collection";

    displayProducts(products);

}


// =========================
// FIND MATCHING PRODUCTS
// =========================

function getMatchingProducts(keyword) {

    keyword = keyword.toLowerCase().trim();

    // Return all products if search is empty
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

    if (!searchReady) return;

    let keyword = headerSearch.value.trim();

    // Clear previous results
    suggestionList.innerHTML = "";
    searchProductList.innerHTML = "";

    // Show or hide clear button
    clearSearch.hidden = headerSearch.value === "";

    // Hide dropdown when search is empty
    if (keyword === "") {

        closeSearchDropdown();

        return;

    }

    // Find matching products
    let matchingProducts = getMatchingProducts(keyword);

    // Show dropdown
    searchDropdown.hidden = false;

    headerSearch.setAttribute("aria-expanded", "true");

    // Keep header visible
    storeHeader.classList.remove("header-hidden");

    // Hide content when no products are found
    if (searchContent) {

        searchContent.hidden = matchingProducts.length === 0;

    }

    // No results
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

    matchingProducts.slice(0, 7).forEach(function (product) {

        let suggestion = document.createElement("button");

        suggestion.type = "button";
        suggestion.className = "suggestion-item";

        suggestion.textContent = product.name;

        suggestion.addEventListener("click", function () {

            headerSearch.value = product.name;

            searchFromHeader();

        });

        suggestionList.appendChild(suggestion);

    });


    // =========================
    // PRODUCT PREVIEWS
    // =========================

    matchingProducts.slice(0, 4).forEach(function (product) {

        let productItem = document.createElement("button");

        productItem.type = "button";
        productItem.className = "search-product-item";


        // Product image
        let productImage = document.createElement("img");

        productImage.src = product.images[0];
        productImage.alt = product.name;


        // Product information
        let productInfo = document.createElement("span");

        productInfo.className = "search-product-info";


        // Product name
        let productName = document.createElement("span");

        productName.className = "search-product-name";
        productName.textContent = product.name;


        // Product price
        let productPrice = document.createElement("span");

        productPrice.className = "search-product-price";

        productPrice.textContent =
            "$" + product.price.toFixed(2);


        // Add product information
        productInfo.appendChild(productName);
        productInfo.appendChild(productPrice);


        // Add image and information
        productItem.appendChild(productImage);
        productItem.appendChild(productInfo);


        // Select product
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

        productTitle.textContent = "All Plushies";

        productSubtitle.textContent =
            "Explore our plushie collection";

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

    // Remove focus from search area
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


    // Display suggestions when focusing
    headerSearch.addEventListener("focus", displayLiveSearch);


    // Search using button
    searchButton.addEventListener("click", searchFromHeader);


    // View all matching products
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
// CATEGORY FILTER
// =========================

let categoryLinks = document.querySelectorAll(
    ".category-nav a[data-category], " +
    ".category-nav a[data-type], " +
    ".category-nav a[data-series]"
);


// Normalize filter values
function normalizeFilter(value) {

    return String(value || "").trim().toLowerCase();

}


// Filter products
function filterProducts(category, type, series, categoryName) {

    category = normalizeFilter(category);
    type = normalizeFilter(type);
    series = normalizeFilter(series);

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


    // Update product title
    if (series === "live-of-life") {

        productTitle.textContent = "Live of Life Collection";

    } else {

        productTitle.textContent =
            categoryName || (type || category || series).toUpperCase();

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

}


// Category click events
categoryLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        // Clear search input and dropdown
        resetSearch();

        // Get category information
        let category = link.dataset.category;
        let type = link.dataset.type;
        let series = link.dataset.series;

        // Get category name
        let categoryName =
            link.textContent.replace("⌄", "").trim();

        // Apply category filter
        filterProducts(category, type, series, categoryName);

    });

});


// =========================
// ADD TO CART
// =========================

function addToCart(id) {

    // Get existing shopping cart
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Find existing product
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


    // Save shopping cart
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
// INITIALIZE PRODUCT PAGE
// =========================

restoreProducts();

displayLiveSearch();


// =========================
// FILTER FROM OTHER PAGES
// =========================

let urlParams = new URLSearchParams(window.location.search);


// Search from other pages
if (urlParams.has("search")) {

    headerSearch.value = urlParams.get("search");

    searchFromHeader();

} else {

    let category = normalizeFilter(urlParams.get("category"));
    let type = normalizeFilter(urlParams.get("type"));
    let series = normalizeFilter(urlParams.get("series"));


    // Check whether filter parameters exist
    if (category || type || series) {

        // Find matching navigation link
        let link = Array.from(categoryLinks).find(function (item) {

            return normalizeFilter(item.dataset.category) === category &&
                normalizeFilter(item.dataset.type) === type &&
                normalizeFilter(item.dataset.series) === series;

        });


        // Apply category filter
        if (link) {

            link.click();

        } else {

            filterProducts(category, type, series);

        }

    }

}
