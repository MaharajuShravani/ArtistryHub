const currentUser =
    JSON.parse(
        localStorage.getItem("currentUser")
    );


if (
    !currentUser ||
    currentUser.role !== "buyer"
) {

    alert("Please login as a buyer.");

    window.location.href =
        "./index.html";

}


const artworksContainer =
    document.getElementById(
        "artworksContainer"
    );


const searchInput =
    document.getElementById(
        "searchInput"
    );


const categoryFilter =
    document.getElementById(
        "categoryFilter"
    );
    const sortFilter =
    document.getElementById(
        "sortFilter"
    );


const artworks =
    JSON.parse(
        localStorage.getItem("artworks")
    ) || [];


// Display artworks
function displayArtworks() {

    const searchText =
        searchInput.value
            .toLowerCase()
            .trim();


    const selectedCategory =
        categoryFilter.value;


    const filteredArtworks =
        artworks.filter(
            artwork => {

                const matchesSearch =
                    artwork.title
                        .toLowerCase()
                        .includes(searchText);


                const matchesCategory =
                    selectedCategory === "all" ||
                    artwork.category ===
                    selectedCategory;


                return (
                    matchesSearch &&
                    matchesCategory
                );

            }
        );
        // Sorting
if (
    sortFilter.value === "priceLow"
) {

    filteredArtworks.sort(
        (a, b) =>
            Number(a.price) -
            Number(b.price)
    );

}


if (
    sortFilter.value === "priceHigh"
) {

    filteredArtworks.sort(
        (a, b) =>
            Number(b.price) -
            Number(a.price)
    );

}


if (
    sortFilter.value === "newest"
) {

    filteredArtworks.sort(
        (a, b) =>
            b.id - a.id
    );

}


    if (
        filteredArtworks.length === 0
    ) {

        artworksContainer.innerHTML = `

            <div class="no-artworks">

                <h2>
                    No artworks found 🎨
                </h2>

                <p>
                    Try another search or category.
                </p>

            </div>

        `;

        return;

    }


    artworksContainer.innerHTML =

        filteredArtworks.map(
            artwork => `

                <div class="artwork-card">

                    <img
                        src="${artwork.image}"
                        alt="${artwork.title}"
                    >


                    <div class="artwork-content">

                        <h2>
                            ${artwork.title}
                        </h2>


                        <p class="artist-name">

                            By
                            ${artwork.artistName}

                        </p>


                        <span class="category">

                            ${artwork.category}

                        </span>


                        <div class="price">

                            ₹${artwork.price}

                        </div>


                        <a
                            href="./artwork-details.html?id=${artwork.id}"
                            class="view-btn"
                        >

                            View Details

                        </a>

                    </div>

                </div>

            `
        ).join("");

}


searchInput.addEventListener(
    "input",
    displayArtworks
);


categoryFilter.addEventListener(
    "change",
    displayArtworks
);
sortFilter.addEventListener(
    "change",
    displayArtworks
);


displayArtworks(); 