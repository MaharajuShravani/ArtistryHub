const currentUser =
    JSON.parse(localStorage.getItem("currentUser"));


if (!currentUser || currentUser.role !== "artist") {

    alert("Please login as an artist.");

    window.location.href =
        "./index.html";

}


const artworkForm =
    document.getElementById("artworkForm");


artworkForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const imageFile =
            document.getElementById(
                "artworkImage"
            ).files[0];


        const title =
            document.getElementById(
                "artworkTitle"
            ).value.trim();


        const description =
            document.getElementById(
                "artworkDescription"
            ).value.trim();


        const category =
            document.getElementById(
                "artworkCategory"
            ).value;


        const price =
            document.getElementById(
                "artworkPrice"
            ).value;


        if (!imageFile) {

    alert("Please select an artwork image.");

    return;

}


if (title.length < 3) {

    alert("Artwork title must contain at least 3 characters.");

    return;

}


if (description.length < 10) {

    alert("Description must contain at least 10 characters.");

    return;

}


if (category === "") {

    alert("Please select a category.");

    return;

}


if (price <= 0) {

    alert("Price must be greater than ₹0.");

    return;

}


        const reader =
            new FileReader();


        reader.onload = function () {

            const artwork = {

                id: Date.now(),

                artistId: currentUser.id,

                artistName: currentUser.name,

                title: title,

                description: description,

                category: category,

                price: Number(price),

                image: reader.result,

                createdAt:
                    new Date().toISOString()

            };


            let artworks =
                JSON.parse(
                    localStorage.getItem(
                        "artworks"
                    )
                ) || [];


            artworks.push(artwork);


            localStorage.setItem(

                "artworks",

                JSON.stringify(artworks)

            );


            alert(
                "Artwork uploaded successfully!"
            );


            window.location.href =
                "./artist-dashboard.html";

        };


        reader.readAsDataURL(imageFile);

    }

);