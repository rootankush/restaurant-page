import "./styles/about.css";
import mapImg from "./assets/images/about_page.png";

export const loadAbout = function () {
	const contentDiv = document.getElementById("content");
	const aboutPageDiv = document.createElement("div");
	const aboutPageImg = document.createElement("img");
	const aboutPagePara = document.createElement("p");
	const aboutPageContact = document.createElement("p");

	aboutPageDiv.classList.add("aboutPageDiv");
	aboutPagePara.classList.add("aboutPagePara");
	aboutPageImg.classList.add("aboutPageImg");
	aboutPageContact.classList.add("aboutPageContact");

	aboutPageImg.src = mapImg;
	aboutPagePara.textContent =
		"Mess food is 6 days a week.\n Sundays are for you.\n We’ve curated the best local eats to end the roommate debate.\n Find your next budget-friendly meal in seconds.";
	aboutPageContact.textContent =
		"phone: +91 98765 43210 \n email: hello@treatyourself.com \n address: 123 Foodie Street, Indiranagar, Bangalore - 560038";

	aboutPageDiv.append(aboutPageImg, aboutPagePara, aboutPageContact);

	contentDiv.append(aboutPageDiv);
};
