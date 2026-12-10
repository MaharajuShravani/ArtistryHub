const artistRegistrationForm =
    document.getElementById("artistRegistrationForm");


if (artistRegistrationForm) {

    artistRegistrationForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                document.getElementById("artistName").value.trim();


            const email =
                document.getElementById("artistEmail").value.trim();


            const phone =
                document.getElementById("artistPhone").value.trim();


            const password =
                document.getElementById("artistPassword").value;


            const confirmPassword =
                document.getElementById("confirmPassword").value;


            const bio =
                document.getElementById("artistBio").value.trim();
                if (name.length < 3) {

    alert("Name must contain at least 3 characters.");

    return;

}


if (!email.includes("@")) {

    alert("Please enter a valid email address.");

    return;

}


if (!/^[0-9]{10}$/.test(phone)) {

    alert("Phone number must contain exactly 10 digits.");

    return;

}


if (password.length < 5) {

    alert("Password must contain at least 6 characters.");

    return;

}



            if (password !== confirmPassword) {

                alert("Passwords do not match!");

                return;
            }


            let users =
                JSON.parse(localStorage.getItem("users")) || [];


            const existingUser =
                users.find(
                    user => user.email === email
                );


            if (existingUser) {

                alert("Email is already registered!");

                return;
            }


            const artist = {

                id: Date.now(),

                name: name,

                email: email,

                phone: phone,

                password: password,

                role: "artist",

                bio: bio,

                createdAt: new Date().toISOString()

            };


            users.push(artist);


            localStorage.setItem(
                "users",
                JSON.stringify(users)
            );


            localStorage.setItem(
                "currentUser",
                JSON.stringify(artist)
            );


            alert(
                "Artist account created successfully!"
            );


            window.location.href =
                "./artist-dashboard.html";

        }

    );

}
const buyerRegistrationForm =
    document.getElementById("buyerRegistrationForm");


if (buyerRegistrationForm) {

    buyerRegistrationForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                document.getElementById(
                    "buyerName"
                ).value.trim();

            

            const email =
                document.getElementById(
                    "buyerEmail"
                ).value.trim();


            const phone =
                document.getElementById(
                    "buyerPhone"
                ).value.trim();


            const password =
                document.getElementById(
                    "buyerPassword"
                ).value;


            const confirmPassword =
                document.getElementById(
                    "buyerConfirmPassword"
                ).value;
                if (name.length < 3) {

    alert("Name must contain at least 3 characters.");

    return;

}


if (!email.includes("@")) {

    alert("Please enter a valid email address.");

    return;

}


if (!/^[0-9]{10}$/.test(phone)) {

    alert("Phone number must contain exactly 10 digits.");

    return;

}


if (password.length < 5) {

    alert("Password must contain at least 6 characters.");

    return;

}


if (password !== confirmPassword) {

    alert("Passwords do not match!");

    return;

}


            if (
                password !==
                confirmPassword
            ) {

                alert(
                    "Passwords do not match!"
                );

                return;

            }


            let users =
                JSON.parse(
                    localStorage.getItem(
                        "users"
                    )
                ) || [];


            const existingUser =
                users.find(
                    user =>
                        user.email === email
                );


            if (existingUser) {

                alert(
                    "Email is already registered!"
                );

                return;

            }


            const buyer = {

                id: Date.now(),

                name: name,

                email: email,

                phone: phone,

                password: password,

                role: "buyer",

                createdAt:
                    new Date().toISOString()

            };


            users.push(buyer);


            localStorage.setItem(

                "users",

                JSON.stringify(users)

            );


            localStorage.setItem(

                "currentUser",

                JSON.stringify(buyer)

            );


            alert(
                "Buyer account created successfully!"
            );


            window.location.href =
                "./buyer-dashboard.html";

        }

    );

}
// ===============================
// LOGIN
// ===============================

const loginForm =
    document.getElementById("loginForm");


if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const email =
                document.getElementById(
                    "loginEmail"
                ).value.trim();


            const password =
                document.getElementById(
                    "loginPassword"
                ).value;
                if (email === "") {

    alert("Please enter your email.");

    return;

}


if (password === "") {

    alert("Please enter your password.");

    return;

}


if (!email.includes("@")) {

    alert("Please enter a valid email address.");

    return;

}


if (password.length < 5) {

    alert("Password must contain at least 6 characters.");

    return;

}


            const users =
                JSON.parse(
                    localStorage.getItem(
                        "users"
                    )
                ) || [];


            const user =
                users.find(
                    user =>
                        user.email === email &&
                        user.password === password
                );


            if (!user) {

                alert(
                    "Invalid email or password!"
                );

                return;

            }


            // Save logged-in user
            localStorage.setItem(

                "currentUser",

                JSON.stringify(user)

            );


            alert(
                "Login successful!"
            );


            // Redirect based on role
            if (
                user.role === "artist"
            ) {

                window.location.href =
                    "./artist-dashboard.html";

            } else if (
                user.role === "buyer"
            ) {

                window.location.href =
                    "./buyer-dashboard.html";

            }

        }

    );

}