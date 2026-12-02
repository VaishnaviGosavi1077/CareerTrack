
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const jobCards = document.querySelectorAll(".job-card");

function searchInternships() {

    const searchValue = searchInput.value.toLowerCase().trim();

    jobCards.forEach((card) => {

        const jobDetails = card.innerText.toLowerCase();

        if (jobDetails.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

}

searchButton.addEventListener("click", () => {
    searchInternships();

    document.getElementById("internships").scrollIntoView({
        behavior: "smooth"
    });
});

searchInput.addEventListener("input", searchInternships);


// Demo buttons
const detailButtons = document.querySelectorAll(".details-btn");

detailButtons.forEach((button) => {

    button.addEventListener("click", () => {
        alert("Internship details page will be developed next!");
    });

});
