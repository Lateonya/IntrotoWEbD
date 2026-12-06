
const form = document.querySelector('#registration-form');

form.addEventListener('submit', function(event) {
console.log('Form submission attempted');
});


const form = document.querySelector('#registration-form');

form.addEventListener('submit', function(event) {
event.preventDefault();
console.log('Default submission prevented');
});



<script>

document.getElementById("registrationForm").addEventListener("submit", function(event) {

    // Prevent transferring to another page
    event.preventDefault();

    // Get user information
    let firstName = document.getElementById("firstName").value.trim();
    let lastName = document.getElementById("lastName").value.trim();
    let email = document.getElementById("email").value.trim();

    let valid = true;

    // Clear previous error messages
    document.getElementById("firstError").innerHTML = "";
    document.getElementById("lastError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("successMessage").innerHTML = "";

    // Check First Name
    if (firstName === "") {
        document.getElementById("firstError").innerHTML =
            "First name is required.";
        valid = false;
    }

    // Check Last Name
    if (lastName === "") {
        document.getElementById("lastError").innerHTML =
            "Last name is required.";
        valid = false;
    }

    // Check Email
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        document.getElementById("emailError").innerHTML =
            "Email is required.";
        valid = false;
    }
    else if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerHTML =
            "Please enter a valid email address.";
        valid = false;
    }

    // Successful validation
    if (valid) {
        document.getElementById("successMessage").innerHTML =
            "Registration Successful! Thank you for registering.";
    }

});

</script>
  
