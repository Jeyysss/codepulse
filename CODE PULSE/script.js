const navbarMenu = document.querySelector(".navbar .links");
const menuBtn = document.querySelector(".menu-btn");
const hideMenuBtn = document.querySelector(".navbar .links .close-btn");

const showPopupBtn = document.querySelector(".login-btn");
const formPopup = document.querySelector(".form-popup");
const hidePopupBtns = document.querySelectorAll(".form-popup .close-btn");
const loginSignupLinks = document.querySelectorAll(".form-box .bottom-link a");

// Show mobile menu
menuBtn.addEventListener("click", () => {
  navbarMenu.classList.add("show-menu");
});

// Hide mobile menu
hideMenuBtn.addEventListener("click", () => {
  navbarMenu.classList.remove("show-menu");
});

// Show popup
showPopupBtn.addEventListener("click", () => {
  document.body.classList.add("show-popup");
});

// Hide popup
hidePopupBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    document.body.classList.remove("show-popup");
    formPopup.classList.remove("show-signup");
  });
});

// Switch login <-> signup
loginSignupLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    if (link.id === "signup-link") {
      formPopup.classList.add("show-signup");
    } else {
      formPopup.classList.remove("show-signup");
    }
  });
});

