// COUNTRY SEARCH
const searchInput = document.getElementById("searchCountry");
if (searchInput) {
    searchInput.addEventListener("input", function() {
        let searchValue = searchInput.value.toLowerCase();
        let countries = document.querySelectorAll(".country-card");
        countries.forEach(function(country) {
            let countryName = country.querySelector("h2").textContent.toLowerCase();
            if (countryName.includes(searchValue)) {
                country.style.display = "block";
            }
            else {
                country.style.display = "none";
            }
        });
    });
}
