let currentUser =
    JSON.parse(
        localStorage.getItem("currentUser")
    );


if (!currentUser || currentUser.role !== "artist") {

    alert("Please login as an artist.");

    window.location.href =
        "./index.html";

}


// Display existing data
document.getElementById("name").value =
    currentUser.name;


document.getElementById("email").value =
    currentUser.email;


document.getElementById("phone").value =
    currentUser.phone;


document.getElementById("bio").value =
    currentUser.bio || "";


// Get form
const updateProfileForm =
    document.getElementById(
        "updateProfileForm"
    );


updateProfileForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const updatedName =
            document.getElementById(
                "name"
            ).value.trim();


        const updatedPhone =
            document.getElementById(
                "phone"
            ).value.trim();


        const updatedBio =
            document.getElementById(
                "bio"
            ).value.trim();


        const updatedPassword =
            document.getElementById(
                "password"
            ).value;

            if (
    updatedName === "" ||
    updatedPhone === ""
) {

    alert(
        "Name and phone number are required!"
    );

    return;

}


        // Update current user
        currentUser.name =
            updatedName;


        currentUser.phone =
            updatedPhone;


        currentUser.bio =
            updatedBio;


        if (updatedPassword !== "") {

            currentUser.password =
                updatedPassword;

        }


        // Update users array
        let users =
            JSON.parse(
                localStorage.getItem(
                    "users"
                )
            ) || [];


        users =
            users.map(
                user => {

                    if (
                        user.id ===
                        currentUser.id
                    ) {

                        return currentUser;

                    }

                    return user;

                }
            );


        // Save updated data
        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );


        localStorage.setItem(
            "currentUser",
            JSON.stringify(
                currentUser
            )
        );


        alert(
            "Profile updated successfully!"
        );


        window.location.href =
            "./artist-dashboard.html";

    }

);