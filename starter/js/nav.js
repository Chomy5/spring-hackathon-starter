// ==========================================================
// Spring Hackathon: nav.js
// Follow the slides. Write your code under each task comment.
// ==========================================================

// N4: Open and close the menu when the Menu button is clicked

const menuButton = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuButton && mainNav) {
	menuButton.addEventListener("click", () => {
		const isOpen = mainNav.classList.toggle("open");
		menuButton.setAttribute("aria-expanded", String(isOpen));
	});
}

// S2 (stretch): Close the menu after a link is clicked

