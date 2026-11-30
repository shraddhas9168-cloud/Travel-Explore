
// Search destinations
const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card");
const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value.toLowerCase();
    let visibleCount = 0;

    cards.forEach(function (card) {

        const destination = card.dataset.name;

        if (destination.includes(searchValue)) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }

    });

    noResults.hidden = visibleCount !== 0;

});

// Explore More button
function showDetails(place) {

    const details = {
        Manali: "Manali is famous for its mountains, snow and adventure activities.",
        Goa: "Goa is popular for its beaches, water sports and beautiful sunsets.",
        Jaipur: "Jaipur is known for its royal palaces, forts and rich culture.",
        Kerala: "Kerala is famous for its backwaters, greenery and natural beauty."
    };

    alert(details[place]);

}
