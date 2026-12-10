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


// Get artwork ID from URL
const urlParams =
    new URLSearchParams(
        window.location.search
    );


const artworkId =
    Number(
        urlParams.get("id")
    );


// Get all artworks
const artworks =
    JSON.parse(
        localStorage.getItem("artworks")
    ) || [];


// Find selected artwork
const artwork =
    artworks.find(
        item =>
            item.id === artworkId
    );


const artworkDetails =
    document.getElementById(
        "artworkDetails"
    );


if (!artwork) {

    artworkDetails.innerHTML = `

        <div class="not-found">

            <h2>
                Artwork not found 🎨
            </h2>

            <a href="./browse-artworks.html">
                Back to Artworks
            </a>

        </div>

    `;

} else {

    artworkDetails.innerHTML = `

        <div class="details-card">

            <div class="image-section">

                <img
                    src="${artwork.image}"
                    alt="${artwork.title}"
                >

            </div>


            <div class="info-section">

                <span class="category">
                    ${artwork.category}
                </span>


                <h1>
                    ${artwork.title}
                </h1>


                <p class="artist-name">

                    Created by
                    <strong>
                        ${artwork.artistName}
                    </strong>

                </p>


                <p class="description">

                    ${artwork.description}

                </p>


                <div class="price">

                    ₹${artwork.price}

                </div>


                <div class="action-buttons">

                    <button
                        onclick="addToWishlist(${artwork.id})"
                        class="wishlist-btn"
                    >
                        ❤️ Add to Wishlist
                    </button>


                    <button
                        onclick="buyArtwork(${artwork.id})"
                        class="buy-btn"
                    >
                        🛒 Buy Now
                    </button>

                </div>

            </div>

        </div>

    `;

}


// Add to Wishlist
function addToWishlist(id) {

    let wishlist =
        JSON.parse(
            localStorage.getItem(
                "wishlist"
            )
        ) || [];


    const alreadyAdded =
        wishlist.some(

            item =>
                item.artworkId === id &&
                item.buyerId === currentUser.id

        );


    if (alreadyAdded) {

        alert(
            "Artwork is already in your wishlist!"
        );

        return;

    }


    wishlist.push({

        id: Date.now(),

        artworkId: id,

        buyerId: currentUser.id,

        addedAt:
            new Date().toISOString()

    });


    localStorage.setItem(

        "wishlist",

        JSON.stringify(wishlist)

    );


    alert(
        "Artwork added to wishlist ❤️"
    );

}


// Buy Artwork
// Buy Artwork
function buyArtwork(id) {

    const artwork =
        artworks.find(
            item =>
                item.id === id
        );


    if (!artwork) {

        return;

    }


    // Get existing orders
    let orders =
        JSON.parse(
            localStorage.getItem(
                "orders"
            )
        ) || [];


    // Check if buyer already purchased this artwork
    const alreadyPurchased =
        orders.some(

            order =>
                order.artworkId === id &&
                order.buyerId === currentUser.id

        );


    if (alreadyPurchased) {

        alert(
            "You have already purchased this artwork! 🎨"
        );

        return;

    }


    const confirmPurchase =
        confirm(
            `Buy "${artwork.title}" for ₹${artwork.price}?`
        );


    if (!confirmPurchase) {

        return;

    }


    const order = {

        id: Date.now(),

        artworkId: artwork.id,

        artworkTitle: artwork.title,

        artworkImage: artwork.image,

        artistId: artwork.artistId,

        artistName: artwork.artistName,

        buyerId: currentUser.id,

        buyerName: currentUser.name,

        amount: artwork.price,

        status: "Pending",

        createdAt:
            new Date().toISOString()

    };


    orders.push(order);


    localStorage.setItem(

        "orders",

        JSON.stringify(orders)

    );


    alert(
        "Order placed successfully! 🎉"
    );


    window.location.href =
        "./orders.html";

}


   