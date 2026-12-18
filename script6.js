
// Filter Gallery by Category
function filterGallery(category, button) {

    let items = document.querySelectorAll(".gallery-item");

    items.forEach(function(item) {

        if (category === "all" || item.classList.contains(category)) {
            item.classList.remove("hide");
        } else {
            item.classList.add("hide");
        }

    });

    // Change active navigation button
    let buttons = document.querySelectorAll(".navbar button");

    buttons.forEach(function(btn) {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    // Clear search when changing category
    document.getElementById("searchInput").value = "";
}


// Search Gallery
function searchGallery() {

    let search = document.getElementById("searchInput")
        .value.toLowerCase();

    let items = document.querySelectorAll(".gallery-item");

    items.forEach(function(item) {

        let title = item.querySelector("h3").textContent.toLowerCase();

        let description = item.querySelector("p").textContent.toLowerCase();

        let imageAlt = item.querySelector("img").alt.toLowerCase();

        if (
            title.includes(search) ||
            description.includes(search) ||
            imageAlt.includes(search)
        ) {
            item.classList.remove("hide");
        } else {
            item.classList.add("hide");
        }

    });

    // Reset active category
    document.querySelectorAll(".navbar button").forEach(function(btn) {
        btn.classList.remove("active");
    });

}


// Open Image Modal
function openModal(img) {

    let modal = document.getElementById("myModal");

    let modalImage = document.getElementById("modalImage");

    let modalTitle = document.getElementById("modalTitle");

    let modalDescription = document.getElementById("modalDescription");

    modal.style.display = "block";

    modalImage.src = img.src;

    let item = img.parentElement;

    modalTitle.textContent = item.querySelector("h3").textContent;

    modalDescription.textContent = item.querySelector("p").textContent;

}


// Close Image Modal
function closeModal() {

    document.getElementById("myModal").style.display = "none";

}


// Close modal using Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeModal();
    }

});
