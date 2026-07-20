// ===============================
// SHOW / HIDE PASSWORD
// ===============================

function togglePassword(id) {
    const input = document.getElementById(id);

    if (input.type === "password") {
        input.type = "text";
    } else {
        input.type = "password";
    }
}

// ===============================
// CLEAR ERROR MESSAGES
// ===============================

function clearErrors() {

    const errors = document.querySelectorAll(".text-danger");

    errors.forEach(error => {
        error.innerHTML = "";
    });

    const inputs = document.querySelectorAll(".form-control");

    inputs.forEach(input => {
        input.classList.remove("success");
        input.classList.remove("invalid");
    });

}

// ===============================
// SIGNUP
// ===============================

const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function (e) {

    e.preventDefault();

    clearErrors();

    const fullname = document.getElementById("fullname");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const city = document.getElementById("city");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    let valid = true;

    // REGEX

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const phoneRegex =
        /^[0-9]{10}$/;

    const cityRegex =
        /^[A-Za-z ]+$/;

    const passwordRegex =
        /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

    // ======================
    // NAME
    // ======================

    if (fullname.value.trim() === "") {

        document.getElementById("nameError").innerHTML =
            "Full Name is required";

        fullname.classList.add("invalid");

        valid = false;

    } else {

        fullname.classList.add("success");

    }

    // ======================
    // EMAIL
    // ======================

    if (!emailRegex.test(email.value)) {

        document.getElementById("emailError").innerHTML =
            "Enter a valid email";

        email.classList.add("invalid");

        valid = false;

    } else {

        email.classList.add("success");

    }

    // ======================
    // PHONE
    // ======================

    if (!phoneRegex.test(phone.value)) {

        document.getElementById("phoneError").innerHTML =
            "Phone number must contain 10 digits";

        phone.classList.add("invalid");

        valid = false;

    } else {

        phone.classList.add("success");

    }

    // ======================
    // CITY
    // ======================

    if (!cityRegex.test(city.value)) {

        document.getElementById("cityError").innerHTML =
            "Only alphabets are allowed";

        city.classList.add("invalid");

        valid = false;

    } else {

        city.classList.add("success");

    }

    // ======================
    // PASSWORD
    // ======================

    if (!passwordRegex.test(password.value)) {

        document.getElementById("passwordError").innerHTML =
            "Minimum 8 characters with letters and numbers";

        password.classList.add("invalid");

        valid = false;

    } else {

        password.classList.add("success");

    }

    // ======================
    // CONFIRM PASSWORD
    // ======================

    if (confirmPassword.value !== password.value) {

        document.getElementById("confirmError").innerHTML =
            "Passwords do not match";

        confirmPassword.classList.add("invalid");

        valid = false;

    } else {

        confirmPassword.classList.add("success");

    }

    // ======================
    // SAVE USER
    // ======================

    if (valid) {

        const user = {

            fullname: fullname.value,

            email: email.value,

            phone: phone.value,

            city: city.value,

            password: password.value

        };

        localStorage.setItem(
            "user",
            JSON.stringify(user)
        );

        alert("Registration Successful!");

        signupForm.reset();

        const signupModal =
            bootstrap.Modal.getInstance(
                document.getElementById("signupModal")
            );

        signupModal.hide();

        new bootstrap.Modal(
            document.getElementById("loginModal")
        ).show();

    }

});

// ===============================
// LOGIN
// ===============================

const loginForm =
    document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    document.getElementById("loginEmailError").innerHTML = "";
    document.getElementById("loginPasswordError").innerHTML = "";

    const email =
        document.getElementById("loginEmail");

    const password =
        document.getElementById("loginPassword");

    const storedUser =
        JSON.parse(
            localStorage.getItem("user")
        );

    if (email.value.trim() === "") {

        document.getElementById("loginEmailError").innerHTML =
            "Email is required";

        return;

    }

    if (password.value.trim() === "") {

        document.getElementById("loginPasswordError").innerHTML =
            "Password is required";

        return;

    }

    if (
        storedUser &&
        email.value === storedUser.email &&
        password.value === storedUser.password
    ) {

        alert("Login Successful!");

        const loginModal =
            bootstrap.Modal.getInstance(
                document.getElementById("loginModal")
            );

        loginModal.hide();

        // Optional: Save login status

        localStorage.setItem("isLoggedIn", "true");

    }

    else {

        alert("Invalid Email or Password");

    }

});