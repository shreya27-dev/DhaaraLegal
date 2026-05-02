window.addEventListener("resize", function () {
  document.body.style.overflowX = "hidden";
});

// Function to disable scrolling
function disableScroll() {
  document.body.style.overflow = "hidden";
}

// Function to enable scrolling
function enableScroll() {
  document.body.style.overflow = "auto";
}

// Function to hide disclaimer
function hideDisclaimer() {
  document.getElementById("disclaimer-popup").style.display = "none";
  enableScroll();
  localStorage.setItem("seenDisclaimer", "true");
}

// Show the disclaimer popup after 4 seconds
setTimeout(function () {
  document.getElementById("disclaimer-popup").style.display = "flex";
  disableScroll(); // Disable scrolling when the popup is shown
}, 1000);

// Handle the "I Agree" button click
const agreeButton = document.getElementById("agree-button");

agreeButton.addEventListener("click", function () {
  document.getElementById("disclaimer-popup").style.display = "none"; // Hide the disclaimer popup
  enableScroll(); // Enable scrolling again

  localStorage.setItem("seenDisclaimer", "true");
  console.log(localStorage.getItem("seenDisclaimer"));
});

// Toggle Menu Function
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Connecting the form to the google sheet

document
  .querySelector(".contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("full-name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    fetch(
      "https://script.google.com/macros/s/AKfycbxomJxGkHXdTnp4bP69kLprh_ClL3N3Uydqh6eCUNH92YlfxZgDOIbMLwK75IzG4SgRoA/exec",
      {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify({ name, email, message }),
        headers: { "Content-Type": "application/json" },
      }
    )
      .then((response) => response.text())
      .then((data) => {
        alert("Your message has been submitted!");
        document.querySelector(".contact-form").reset();
      })
      .catch((error) => console.error("Error:", error));
  });
