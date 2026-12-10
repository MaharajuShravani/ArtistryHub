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


const ordersContainer =
    document.getElementById(
        "ordersContainer"
    );


const orders =
    JSON.parse(
        localStorage.getItem("orders")
    ) || [];


const buyerOrders =
    orders.filter(
        order =>
            order.buyerId === currentUser.id
    );


function displayOrders() {

    if (
        buyerOrders.length === 0
    ) {

        ordersContainer.innerHTML = `

            <div class="empty-orders">

                <h2>
                    No orders yet 📦
                </h2>

                <p>
                    Your purchased artworks will appear here.
                </p>

                <a href="./browse-artworks.html">
                    Explore Artworks
                </a>

            </div>

        `;

        return;

    }


    ordersContainer.innerHTML =

        buyerOrders.map(
            order => `

                <div class="order-card">

                    <img
                        src="${order.artworkImage}"
                        alt="${order.artworkTitle}"
                    >


                    <div class="order-info">

                        <h2>
                            ${order.artworkTitle}
                        </h2>


                        <p>
                            Artist:
                            ${order.artistName}
                        </p>


                        <p>
                            Order ID:
                            #${order.id}
                        </p>


                        <p>
                            Date:
                            ${new Date(
                                order.createdAt
                            ).toLocaleDateString()}
                        </p>

                    </div>


                    <div class="order-status">

                        <h3>
                            ₹${order.amount}
                        </h3>


                        <span>
                            ${order.status}
                        </span>

                    </div>

                </div>

            `
        ).join("");

}


displayOrders();