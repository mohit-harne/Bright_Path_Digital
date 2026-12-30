function toggleMenu() {
  var nav = document.getElementById("navLinks");
  if (nav) {
    nav.classList.toggle("open");
  }
}

function toggleDetails(detailsId, buttonElement) {
  var box = document.getElementById(detailsId);
  if (!box) {
    return;
  }
  if (box.style.display === "block") {
    box.style.display = "none";
    buttonElement.textContent = "View Details";
  } else {
    box.style.display = "block";
    buttonElement.textContent = "Hide Details";
  }
}

function filterProjects(category, clickedButton) {
  var cards = document.getElementsByClassName("project-card");
  var buttons = document.getElementsByClassName("filter-btn");
  var i;

  for (i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  if (clickedButton) {
    clickedButton.classList.add("active");
  }

  for (i = 0; i < cards.length; i++) {
    var cardCategory = cards[i].getAttribute("data-category");
    if (category === "all" || cardCategory === category) {
      cards[i].style.display = "block";
    } else {
      cards[i].style.display = "none";
    }
  }
}

function handleContactSubmit(event) {
  event.preventDefault();

  var name = document.getElementById("fullName").value.trim();
  var email = document.getElementById("email").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var service = document.getElementById("service").value;
  var message = document.getElementById("message").value.trim();
  var statusBox = document.getElementById("formMessage");

  if (name === "" || email === "" || message === "") {
    statusBox.className = "form-message error";
    statusBox.textContent = "Please fill in your name, email address, and message.";
    return false;
  }

  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    statusBox.className = "form-message error";
    statusBox.textContent = "Please enter a valid email address.";
    return false;
  }

  if (phone !== "" && phone.length < 10) {
    statusBox.className = "form-message error";
    statusBox.textContent = "Please enter a valid phone number with at least 10 digits.";
    return false;
  }

  statusBox.className = "form-message success";
  statusBox.textContent = "Thank you, " + name + ". Your inquiry for " + service + " has been received. We will reply within one business day.";

  document.getElementById("contactForm").reset();
  return false;
}
