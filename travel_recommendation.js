const searchInput = document.getElementById('searchInput');
const btnSearch = document.getElementById('btnSearch');
const btnReset = document.getElementById('btnReset');
const resultContainer = document.getElementById('resultContainer');

function searchRecommendations() {
    const query = searchInput.value.toLowerCase().trim();
    resultContainer.innerHTML = '';

    if (!query) {
        resultContainer.innerHTML = '<p class="error-msg">Please enter a keyword (e.g. beach, temple, japan) to search.</p>';
        return;
    }

    fetch('travel_recommendation.json')
        .then(response => {
            if (!response.ok) throw new Error('Network error');
            return response.json();
        })
        .then(data => {
            let results = [];

            if (query.includes('beach')) {
                results = data.beaches || [];
            } else if (query.includes('temple')) {
                results = data.temples || [];
            } else if (data.countries) {
                data.countries.forEach(country => {
                    if (country.name.toLowerCase().includes(query)) {
                        results = results.concat(country.cities);
                    } else {
                        country.cities.forEach(city => {
                            if (city.name.toLowerCase().includes(query)) {
                                results.push(city);
                            }
                        });
                    }
                });
            }

            displayResults(results);
        })
        .catch(error => {
            console.error('Error fetching data:', error);
            resultContainer.innerHTML = '<p class="error-msg">Error loading recommendations data.</p>';
        });
}

function displayResults(results) {
    if (!results || results.length === 0) {
        resultContainer.innerHTML = `<p class="no-results">No destinations found matching "${searchInput.value}".</p>`;
        return;
    }

    results.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
            <img src="${item.imageUrl}" alt="${item.name}">
            <div class="card-body">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <button class="btn-visit"><i class="fa-solid fa-location-dot"></i> Visit Destination</button>
            </div>
        `;

        resultContainer.appendChild(card);
    });
}

function resetSearch() {
    searchInput.value = '';
    resultContainer.innerHTML = '';
}

btnSearch.addEventListener('click', searchRecommendations);
btnReset.addEventListener('click', resetSearch);

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for reaching out! Your message has been sent successfully.');
        contactForm.reset();
    });
}