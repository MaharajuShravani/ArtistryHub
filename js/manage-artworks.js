const currentUser =
    JSON.parse(localStorage.getItem("currentUser"));


if (!currentUser || currentUser.role !== "artist") {

    alert("Please login as an artist.");

    window.location.href =
        "./index.html";

}


let artworks =
    JSON.parse(
        localStorage.getItem("artworks")
    ) || [];


// Show only current artist's artworks
let artistArtworks =
    artworks.filter(
        artwork =>
            artwork.artistId === currentUser.id
    );


const artworksContainer =
    document.getElementById(
        "artworksContainer"
    );


function displayArtworks() {

    if (artistArtworks.length === 0) {

        artworksContainer.innerHTML = `

            <div class="no-artworks">

                <h2>
                    No artworks uploaded yet 🎨
                </h2>

                <p>
                    Upload your first artwork to see it here.
                </p>

            </div>

        `;

        return;

    }


    artworksContainer.innerHTML =

        artistArtworks.map(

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

                        <span class="category">
                            ${artwork.category}
                        </span>

                        <p>
                            ${artwork.description}
                        </p>

                        <div class="price">
                            ₹${artwork.price}
                        </div>

                        <div class="action-buttons">

                            <button
                                class="edit-btn"
                                onclick="editArtwork(${artwork.id})"
                            >
                                ✏️ Edit
                            </button>

                            <button
                                class="delete-btn"
                                onclick="deleteArtwork(${artwork.id})"
                            >
                                🗑️ Delete
                            </button>

                        </div>

                    </div>

                </div>

            `

        ).join("");

}


function deleteArtwork(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this artwork?"
        );


    if (!confirmDelete) {

        return;

    }


    artworks =
        artworks.filter(
            artwork =>
                artwork.id !== id
        );


    localStorage.setItem(

        "artworks",

        JSON.stringify(artworks)

    );


    artistArtworks =
        artworks.filter(

            artwork =>
                artwork.artistId === currentUser.id

        );


    displayArtworks();


    alert(
        "Artwork deleted successfully!"
    );

}


function editArtwork(id) {

    const artwork =
        artworks.find(
            artwork =>
                artwork.id === id
        );


    const newTitle =
        prompt(
            "Enter new artwork title:",
            artwork.title
        );


    if (newTitle === null) {

        return;

    }


    const newPrice =
        prompt(
            "Enter new price:",
            artwork.price
        );


    if (newPrice === null) {

        return;

    }


    artwork.title =
        newTitle;


    artwork.price =
        Number(newPrice);


    localStorage.setItem(

        "artworks",

        JSON.stringify(artworks)

    );


    artistArtworks =
        artworks.filter(

            artwork =>
                artwork.artistId === currentUser.id

        );


    displayArtworks();


    alert(
        "Artwork updated successfully!"
    );

}


displayArtworks();