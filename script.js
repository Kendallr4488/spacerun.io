
// CATEGORY FILTERING

function filterGallery(category, button) {

    const items = document.querySelectorAll(".gallery-item");

    items.forEach(item => {

        const matchesCategory =
            category === "all" ||
            item.classList.contains(category);

        item.classList.toggle("hide", !matchesCategory);

    });

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    // Reset search
    document.getElementById("searchInput").value = "";

    updateResults();
}


// SEARCH FUNCTION

function searchGallery() {

    const search = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const items = document.querySelectorAll(".gallery-item");

    items.forEach(item => {

        const title = item.querySelector("h3").textContent.toLowerCase();

        const description = item.querySelector("p").textContent.toLowerCase();

        const alt = item.querySelector("img").alt.toLowerCase();

        const matches =
            title.includes(search) ||
            description.includes(search) ||
            alt.includes(search);

        item.classList.toggle("hide", !matches);

    });

    // Remove selected category when searching
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    updateResults();
}


// CHECK SEARCH RESULTS

function updateResults() {

    const visibleItems = document.querySelectorAll(
        ".gallery-item:not(.hide)"
    );

    const noResults = document.getElementById("noResults");

    noResults.style.display =
        visibleItems.length === 0 ? "block" : "none";

}


// OPEN IMAGE MODAL

function openModal(img) {

    const modal = document.getElementById("myModal");

    const item = img.closest(".gallery-item");

    document.getElementById("modalImage").src = img.src;

    document.getElementById("modalTitle").textContent =
        item.querySelector("h3").textContent;

    document.getElementById("modalDescription").textContent =
        item.querySelector("p").textContent;

    modal.style.display = "block";

    document.body.style.overflow = "hidden";

}


// CLOSE IMAGE MODAL

function closeModal() {

    document.getElementById("myModal").style.display = "none";

    document.body.style.overflow = "auto";

}


// ESCAPE KEY CLOSES MODAL

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeModal();
    }

});
