// ================= MOBILE MENU =================

// Gets the navigation menu
const navigation = document.querySelector(".navbar nav");


// Function to open and close the mobile menu
function toggleMenu() {

    // Adds or removes the "active" class
    navigation.classList.toggle("active");

}


// ================= VOLUNTEER BUTTON =================

// Function that runs when the volunteer button is clicked
function showMessage() {

    // Finds the paragraph where the message will appear
    const message = document.getElementById("message");

    // Displays a message to the user
    message.textContent =
        "Thank you for your interest! We will be happy to have you as part of our community. 💜";

}

// ================= VOLUNTEER FORM =================

// Get the volunteer form
const volunteerForm = document.getElementById("volunteerForm");


// Check whether the form exists
if (volunteerForm) {

    // Run this code when the user submits the form
    volunteerForm.addEventListener("submit", function(event) {

        // Stop the browser from refreshing the page
        event.preventDefault();


        // Get values entered by the user
        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const interest = document.getElementById("interest").value;

        const message = document.getElementById("messageInput").value.trim();


        // Get the message paragraph
        const formMessage = document.getElementById("formMessage");


        // Check if any required field is empty
        if (
            name === "" ||
            email === "" ||
            interest === "" ||
            message === ""
        ) {

            // Display error message
            formMessage.textContent =
                "Please fill in all the fields.";

            return;
        }


        // Display success message
        formMessage.textContent =
            "Thank you, " + name +
            "! Your volunteer application has been received. 💜";


        // Clear the form
        volunteerForm.reset();

    });

}