import "./styles/home.css";
import briyaniImg from "./assets/images/biryani-removebg-preview.png";

export const loadHome = function () {
	const contentDiv = document.getElementById("content");
	const homePageDiv = document.createElement("div");
	// Home Page Image
	const homePageImage = document.createElement("img");
	homePageImage.classList.add("homePageImage");
	homePageImage.src = briyaniImg;
	// Home Page Para
	const homePageContent = document.createElement("p");
	homePageContent.classList.add("homePageContent");
	homePageContent.textContent = "Yours Stomach's Budget \n Manager";
	// Home Page div
	homePageDiv.classList.add("homePageDiv");
	homePageDiv.append(homePageImage, homePageContent);
	contentDiv.append(homePageDiv);

	// Image spinning
	let rotationAngle = 0;
	const rotationAnimation = function () {
		rotationAngle += 0.2;
		homePageImage.style.transform = "rotate(" + rotationAngle + "deg)";
		requestAnimationFrame(rotationAnimation);
	};
	rotationAnimation();
};
