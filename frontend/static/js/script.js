
// Create a new meeting
function createMeeting() {
    alert("Meeting creation will be connected to Flask in Part 2.");
}

// Join an existing meeting directly
function joinMeeting() {

    const meetingId = prompt("Enter your Meeting ID:");

    // Stop if the user clicks Cancel
    if (meetingId === null) {
        return;
    }

    const cleanMeetingId = meetingId.trim().toUpperCase();

    // Validate Meeting ID
    if (cleanMeetingId === "") {
        alert("Please enter a Meeting ID.");
        return;
    }

    // Create a POST form for Flask
    const form = document.createElement("form");
    form.method = "POST";
    form.action = "/join-meeting";

    const input = document.createElement("input");
    input.type = "hidden";
    input.name = "meeting_id";
    input.value = cleanMeetingId;

    form.appendChild(input);
    document.body.appendChild(form);

    // Submit and open the meeting room
    form.submit();
}

console.log("VirtualMeet frontend loaded successfully!");

// Show and hide password
function togglePassword(inputId, button) {

    const passwordInput = document.getElementById(inputId);

    if (!passwordInput) {
        return;
    }

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        button.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        button.textContent = "Show";
    }
}

// Registration form validation
const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        const password =
            document.getElementById("registerPassword").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        const message =
            document.getElementById("registerMessage");

        if (password.length < 8) {

            event.preventDefault();

            message.textContent =
                "Password must contain at least 8 characters.";

            message.style.color = "red";

            return;
        }

        if (password !== confirmPassword) {

            event.preventDefault();

            message.textContent =
                "Passwords do not match.";

            message.style.color = "red";

            return;
        }
    });
}
