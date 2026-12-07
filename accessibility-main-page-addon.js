
// =========================
// FILTER FROM OTHER PAGES
// =========================

let accessibilityParams = new URLSearchParams(
    window.location.search
);

// Check whether the URL contains a search keyword
if (accessibilityParams.has("search")) {

    headerSearch.value = accessibilityParams.get("search");

    searchFromHeader();

} else {

    // Get category information from URL
    let category = normalizeFilter(
        accessibilityParams.get("category")
    );

    let type = normalizeFilter(
        accessibilityParams.get("type")
    );

    let series = normalizeFilter(
        accessibilityParams.get("series")
    );

    // Check whether a filter exists
    if (category || type || series) {

        // Find the matching navigation link
        let link = Array.from(categoryLinks).find(function (item) {

            return normalizeFilter(item.dataset.category) === category &&
                normalizeFilter(item.dataset.type) === type &&
                normalizeFilter(item.dataset.series) === series;

        });

        // Automatically activate category filtering
        if (link) {

            link.click();

        }

    }

}
