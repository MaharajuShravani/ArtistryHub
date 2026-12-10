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


// Display buyer name
document.getElementById(
    "buyerName"
).textContent =
    currentUser.name;


// Get artworks
const artworks =
    JSON.parse(
        localStorage.getItem("artworks")
    ) || [];


// Get wishlist
const wishlist =
    JSON.parse(
        localStorage.getItem("wishlist")
    ) || [];


// Get orders
const orders =
    JSON.parse(
        localStorage.getItem("orders")
    ) || [];


// Count buyer's wishlist items
const buyerWishlist =
    wishlist.filter(
        item =>
            item.buyerId === currentUser.id
    );


// Count buyer's orders
const buyerOrders =
    orders.filter(
        order =>
            order.buyerId === currentUser.id
    );


// Display statistics
document.getElementById(
    "totalArtworks"
).textContent =
    artworks.length;


document.getElementById(
    "wishlistCount"
).textContent =
    buyerWishlist.length;


document.getElementById(
    "orderCount"
).textContent =
    buyerOrders.length;


// Logout function
function logout() {

    localStorage.removeItem(
        "currentUser"
    );


    window.location.href =
        "./index.html";

}