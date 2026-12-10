const currentUser =
    JSON.parse(
        localStorage.getItem("currentUser")
    );


if (
    !currentUser ||
    currentUser.role !== "artist"
) {

    alert("Please login as an artist.");

    window.location.href =
        "./index.html";

}


// Display artist name
document.getElementById(
    "artistName"
).textContent =
    currentUser.name;


document.getElementById(
    "welcomeName"
).textContent =
    currentUser.name;


// Get artworks
const artworks =
    JSON.parse(
        localStorage.getItem("artworks")
    ) || [];


// Get orders
const orders =
    JSON.parse(
        localStorage.getItem("orders")
    ) || [];


// Get only this artist's artworks
const artistArtworks =
    artworks.filter(

        artwork =>
            artwork.artistId ===
            currentUser.id

    );


// Get only this artist's orders
const artistOrders =
    orders.filter(

        order =>
            order.artistId ===
            currentUser.id

    );


// Total artworks
document.getElementById(
    "totalArtworks"
).textContent =
    artistArtworks.length;


// Total sales
document.getElementById(
    "totalSales"
).textContent =
    artistOrders.length;


// Total revenue
const totalRevenue =
    artistOrders.reduce(

        (total, order) =>

            total +
            Number(order.amount),

        0

    );


document.getElementById(
    "totalRevenue"
).textContent =
    `₹${totalRevenue}`;


// Display recent activity
const recentActivity =
    document.getElementById(
        "recentActivity"
    );


if (
    artistArtworks.length > 0
) {

    recentActivity.innerHTML =

    artistArtworks
        .slice(-3)
        .reverse()
        .map(

            artwork => `

                <div class="activity-card">

                    <img
                        src="${artwork.image}"
                        alt="${artwork.title}"
                    >

                    <div>

                        <h3>
                            ${artwork.title}
                        </h3>

                        <p>
                            ${artwork.category}
                        </p>

                    </div>

                </div>

            `

        )
        .join("");

}


// Logout function
function logout() {

    localStorage.removeItem(
        "currentUser"
    );


    window.location.href =
        "./index.html";

}