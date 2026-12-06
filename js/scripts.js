<script>
function validateForm() {

    let firstName = document.getElementById("firstName").value.trim();
    let lastName = document.getElementById("lastName").value.trim();
    let email = document.getElementById("email").value.trim();

    let message = document.getElementById("message");

    // Check first name
    if (firstName === "") {
        message.innerHTML = "Please enter your first name.";
        return false;
    }

    // Check last name
    if (lastName === "") {
        message.innerHTML = "Please enter your last name.";
        return false;
    }

    // Check email
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        message.innerHTML = "Please enter your email.";
        return false;
    }

    if (!emailPattern.test(email)) {
        message.innerHTML = "Please enter a valid email address.";
        return false;
    }

    // Successful validation
    message.innerHTML = "Form submitted successfully!";
    message.style.color = "green";

    return false;
}
</script>