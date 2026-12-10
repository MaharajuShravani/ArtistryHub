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


const ordersContainer =
    document.getElementById(
        "artistOrdersContainer"
    );


const orders =
    JSON.parse(
        localStorage.getItem("orders")
    ) || [];


// Get only orders related to the logged-in artist
const artistOrders =
    orders.filter(
        order =>
            order.artistId === currentUser.id
    );


function displayArtistOrders() {

    if (
        artistOrders.length === 0
    ) {

        ordersContainer.innerHTML = `

            <div class="empty-orders">

                <h2>
                    No sales yet 📦
                </h2>

                <p>
                    Orders for your artworks
                    will appear here.
                </p>

            </div>

        `;

        return;

    }


    ordersContainer.innerHTML =

        artistOrders.map(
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
                            Buyer:
                            ${order.buyerName}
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


                        <span class="status">
                            ${order.status}
                        </span>


                        <select
                            onchange="
                                updateOrderStatus(
                                    ${order.id},
                                    this.value
                                )
                            "
                        >

                            <option
                                value="Pending"
                                ${
                                    order.status ===
                                    "Pending"
                                        ? "selected"
                                        : ""
                                }
                            >
                                Pending
                            </option>


                            <option
                                value="Processing"
                                ${
                                    order.status ===
                                    "Processing"
                                        ? "selected"
                                        : ""
                                }
                            >
                                Processing
                            </option>


                            <option
                                value="Shipped"
                                ${
                                    order.status ===
                                    "Shipped"
                                        ? "selected"
                                        : ""
                                }
                            >
                                Shipped
                            </option>


                            <option
                                value="Delivered"
                                ${
                                    order.status ===
                                    "Delivered"
                                        ? "selected"
                                        : ""
                                }
                            >
                                Delivered
                            </option>

                        </select>

                    </div>

                </div>

            `
        ).join("");

}


function updateOrderStatus(
    orderId,
    newStatus
) {

    let allOrders =
        JSON.parse(
            localStorage.getItem("orders")
        ) || [];


    allOrders =
        allOrders.map(
            order => {

                if (
                    order.id === orderId
                ) {

                    order.status =
                        newStatus;

                }


                return order;

            }
        );


    localStorage.setItem(
        "orders",
        JSON.stringify(allOrders)
    );


    alert(
        "Order status updated successfully!"
    );


    location.reload();

}


displayArtistOrders();