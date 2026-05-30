
/* explore button animation */
let exploreBtn = document.getElementById("exploreBtn");
let exploreLink = document.getElementById("exploreLink");

if (exploreBtn && exploreLink) {
    exploreBtn.addEventListener("mouseover", function() {
        exploreLink.textContent = "Let's explore!";
        exploreBtn.style.transform = "scale(1.08)";
    });

    exploreBtn.addEventListener("mouseout", function() {
        exploreLink.textContent = "Explore the trips now!";
        exploreBtn.style.transform = "scale(1)";
    });

    exploreBtn.addEventListener("mousedown", function() {
        exploreBtn.style.transform = "scale(0.95)";
    });

    exploreBtn.addEventListener("mouseup", function() {
        exploreBtn.style.transform = "scale(1.08)";
    });
}

/* like button 
document.addEventListener("DOMContentLoaded", function () {
  const likeButtons = document.querySelectorAll(".like-btn");

  likeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      button.classList.toggle("liked");

      if (button.classList.contains("liked")) {
        button.textContent = "♥";
      } else {
        button.textContent = "♥";
      }
    });
  });
}); */

/* like button */
document.addEventListener("DOMContentLoaded", function () {
  const likeButtons = document.querySelectorAll(".like-btn");

  likeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      button.classList.toggle("liked");
    });
  });
});

/* booking message */
let bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        document.getElementById("bookingMessage").textContent =
            "Thank you! Your booking has been confirmed.";
        document.getElementById("bookingMessage").style.display = "block";
    });
}





/* price calculation */
document.addEventListener("DOMContentLoaded", function () {

  let destination = document.getElementById("destination");
  let travelers = document.getElementById("Travelers");
  let priceMessage = document.getElementById("priceMessage");

  if (destination && travelers && priceMessage) {
    let prices = {
      farasan: 2300,
      asir: 2200,
      alula: 3500,
      redsea: 5000
    };

    function calculatePrice() {
      let selectedDestination = destination.value;
      let numberOfTravelers = travelers.value;

      if (selectedDestination !== "" && numberOfTravelers !== "") {
        let pricePerPerson = prices[selectedDestination];
        let totalPrice = pricePerPerson * numberOfTravelers;

        priceMessage.style.display = "block";
        priceMessage.textContent = "Total price: " + totalPrice + " SAR";
      } else {
        priceMessage.style.display = "none";
      }
    }

    destination.addEventListener("change", calculatePrice);
    travelers.addEventListener("input", calculatePrice);
  }

});

/* contact form validation and message */
let contactForm = document.getElementById("ContactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let userMessage = document.getElementById("message");
    let contactMessage = document.getElementById("ContactMessage");

    if (name.value === "" || email.value === "" || userMessage.value === "") {
      alert("Please complete all required fields.");
      return;
    }

    if (name.value.trim().length <= 2) {
      alert("Name must be more than 2 characters.");
      return;
    }

    if (!email.checkValidity()) {
      email.reportValidity();
      return;
    }

    if (userMessage.value.trim().length <= 10) {
      alert("Message must be more than 10 characters.");
      return;
    }

    contactMessage.textContent = "Thank you! Your message has been sent.";
    contactMessage.style.display = "block";

    contactForm.reset();
  });
}
