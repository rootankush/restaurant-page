import "./style.css";
import { loadHome } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadAbout } from "./about.js";

loadAbout();

const contentDiv = document.getElementById("content");
const homeButton = document.getElementById("home-btn");
const menuButton = document.getElementById("menu-btn");
const aboutButton = document.getElementById("about-btn");

homeButton.addEventListener("click", function () {
	contentDiv.innerText = "";
	loadHome();
});

menuButton.addEventListener("click", function () {
	contentDiv.innerText = "";
	loadMenu();
});

aboutButton.addEventListener("click", function () {
	contentDiv.innerText = "";
	loadAbout();
});
