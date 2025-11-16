function toggleMenu() {
  const navMenu = document.getElementById("navMenu");
  const hamburger = document.querySelector(".hamburger");
  navMenu.classList.toggle("active");
  hamburger.classList.toggle("active");
}

function closeMenu() {
  const navMenu = document.getElementById("navMenu");
  const hamburger = document.querySelector(".hamburger");
  navMenu.classList.remove("active");
  hamburger.classList.remove("active");

  // Close dropdown if open
  const dropdown = document.querySelector(".nav-dropdown-item");
  if (dropdown) {
    dropdown.classList.remove("active");
  }
}

function toggleDropdown(event) {
  // Only toggle dropdown on mobile
  if (window.innerWidth <= 768) {
    event.preventDefault();
    const dropdownItem = event.target.closest(".nav-dropdown-item");
    dropdownItem.classList.toggle("active");
  }
}
//  Slider image start
let currentSlide = 0;
const slider = document.getElementById("slider");
const slides = document.querySelectorAll(".slide");
const dotsContainer = document.getElementById("dots");

// Create dots
slides.forEach((_, index) => {
  const dot = document.createElement("div");
  dot.className = "dot";
  if (index === 0) dot.classList.add("active");
  dot.onclick = () => goToSlide(index);
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function moveSlide(direction) {
  currentSlide += direction;

  if (currentSlide < 0) {
    currentSlide = slides.length - 1;
  } else if (currentSlide >= slides.length) {
    currentSlide = 0;
  }

  updateSlider();
}

function goToSlide(index) {
  currentSlide = index;
  updateSlider();
}

function updateSlider() {
  slider.style.transform = `translateX(-${currentSlide * 100}%)`;

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentSlide);
  });
}
// Slider image end
