document.getElementById("login-btn").addEventListener("click", function (e) {
    e.preventDefault();

    const numberInput = document.getElementById("input-number");
    const contactNumber = numberInput.value.trim();

    const inputPin = document.getElementById("input-pin");
    const pin = inputPin.value.trim();

    // Validation
    if (contactNumber === "" || pin === "") {
        alert("Please fill in all fields.");
        return;
    }

    if (contactNumber.length !== 11) {
        alert("Mobile number must be 11 digits.");
        return;
    }

    if (pin.length !== 4) {
        alert("PIN must be 4 digits.");
        return;
    }

    // Check credentials
    if (contactNumber === "01883650010" && pin === "0000") {

        // ✅ Save credentials to localStorage
        localStorage.setItem("savedNumber", contactNumber);
        localStorage.setItem("savedPin", pin);

        alert("Login Successful");

        // Redirect to home page
        window.location.assign("home-Cashout.html");

    } else {
        alert("Invalid Number or PIN");
    }
});
