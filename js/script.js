const header = document.querySelector("header");
const navBar = document.querySelector(".navbar");
const menuBtn = document.querySelector(".menu-btn");
const main = document.querySelector("main");
const navLinks = document.querySelectorAll(".nav-links li");

function navToggle() {
  menuBtn.classList.toggle("active");
  header.classList.toggle("expanded");
  navBar.classList.toggle("expanded");
  main.classList.toggle("blur");
}

menuBtn.addEventListener("click", () => {
  navToggle();
});

navLinks.forEach((navLink) => {
  navLink.addEventListener("click", () => {
    navToggle();
  })
})

//Hidden Navbar
{
  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", () => {
    if (lastScrollY < window.scrollY && !header.classList.contains("expanded")) {
      header.classList.add("nav-hidden");
    } else {
      header.classList.remove("nav-hidden");
    }
    lastScrollY = window.scrollY;
  });
}