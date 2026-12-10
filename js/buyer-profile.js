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


const nameInput =
    document.getElementById(
        "buyerName"
    );


const emailInput =
    document.getElementById(
        "buyerEmail"
    );


const phoneInput =
    document.getElementById(
        "buyerPhone"
    );


const bioInput =
    document.getElementById(
        "buyerBio"
    );


const profileForm =
    document.getElementById(
        "buyerProfileForm"
    );


// Display current user data
nameInput.value =
    currentUser.name;


emailInput.value =
    currentUser.email;


phoneInput.value =
    currentUser.phone || "";


bioInput.value =
    currentUser.bio || "";


// Save profile changes
profileForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const updatedName =
            nameInput.value.trim();


        const updatedPhone =
            phoneInput.value.trim();


        const updatedBio =
            bioInput.value.trim();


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


        // Update currentUser
        localStorage.setItem(

            "currentUser",

            JSON.stringify(currentUser)

        );


        // Update user inside users array
        let users =
            JSON.parse(
                localStorage.getItem("users")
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


        localStorage.setItem(

            "users",

            JSON.stringify(users)

        );


        alert(
            "Profile updated successfully! ✅"
        );

    }
);