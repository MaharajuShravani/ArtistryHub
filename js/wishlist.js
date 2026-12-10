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


const wishlistContainer =
    document.getElementById(
        "wishlistContainer"
    );


const wishlist =
    JSON.parse(
        localStorage.getItem("wishlist")
    ) || [];


const artworks =
    JSON.parse(
        localStorage.getItem("artworks")
    ) || [];


// Get wishlist items for current buyer
const buyerWishlist =
    wishlist.filter(
        item =>
            item.buyerId === currentUser.id
    );


// Convert wishlist items into artworks
const wishlistArtworks =
    buyerWishlist.map(
        item =>
            artworks.find(
                artwork =>
                    artwork.id === item.artworkId
            )
    ).filter(
        artwork => artwork
    );


function displayWishlist() {

    if (
        wishlistArtworks.length === 0
    ) {

        wishlistContainer.innerHTML = `

            <div class="empty-wishlist">

                <h2>
                    Your wishlist is empty ❤️
                </h2>

                <p>
                    Start exploring artworks and
                    add your favorites here.
                </p>

                <a href="./browse-artworks.html">
                    Browse Artworks
                </a>

            </div>

        `;

        return;

    }


    wishlistContainer.innerHTML =

        wishlistArtworks.map(
            artwork => `

                <div class="wishlist-card">

                    <img
                        src="${artwork.image}"
                        alt="${artwork.title}"
                    >


                    <div class="wishlist-content">

                        <h2>
                            ${artwork.title}
                        </h2>


                        <p>
                            By ${artwork.artistName}
                        </p>


                        <h3>
                            ₹${artwork.price}
                        </h3>


                        <div class="wishlist-actions">

                            <a
                                href="./artwork-details.html?id=${artwork.id}"
                            >
                                View Details
                            </a>


                            <button
                                onclick="removeFromWishlist(${artwork.id})"
                            >
                                Remove
                            </button>

                        </div>

                    </div>

                </div>

            `
        ).join("");

}


function removeFromWishlist(
    artworkId
) {

    const updatedWishlist =
        wishlist.filter(

            item =>
                !(
                    item.artworkId === artworkId &&
                    item.buyerId === currentUser.id
                )

        );


    localStorage.setItem(

        "wishlist",

        JSON.stringify(updatedWishlist)

    );


    alert(
        "Removed from wishlist"
    );


    location.reload();

}


displayWishlist();