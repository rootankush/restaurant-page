import "./styles/menu.css";

// Food Images
import chickenBriyani from "./assets/images/food/briyani.jpg";
import pizza from "./assets/images/food/pizza.jpg";
import burger from "./assets/images/food/burger.jpg";
import chickenRoll from "./assets/images/food/chicken-roll.jpg";
import momos from "./assets/images/food/momos.jpg";
import eggBriyani from "./assets/images/food/egg-briyani.jpg";
import cupNoodles from "./assets/images/food/cup-noodles.jpg";
import eggFriedRice from "./assets/images/food/egg-fried-rice.jpg";

// Drink Images
import pepsiCan from "./assets/images/drink/pepsi-can-removebg-preview.png";
import dietCoke from "./assets/images/drink/diet-coke-removebg-preview.png";
import limeSoda from "./assets/images/drink/lime-soda-removebg-preview.png";
import appieFizz from "./assets/images/drink/appie-fizz-removebg-preview.png";

export const loadMenu = function () {
	const contentDiv = document.getElementById("content");
	const headerOne = document.createElement("h1");
	const headerTwo = document.createElement("h1");
	const headerThree = document.createElement("h1");
	const headerFour = document.createElement("h1");

	headerOne.classList.add("headerText");
	headerTwo.classList.add("headerText");
	headerThree.classList.add("headerText");
	headerFour.classList.add("headerText");

	const menuDataOne = [
		{ name: "Chicken Briyani", price: "₹280 - ₹320", image: chickenBriyani },
		{ name: "Pizza (Medium)", price: "₹450 - ₹650", image: pizza },
		{ name: "Burger", price: "₹250 - ₹400", image: burger },
	];

	const menuDataTwo = [
		{ name: "Chicken Roll", price: "₹80 - ₹140", image: chickenRoll },
		{ name: "Momos", price: "₹100 - ₹160", image: momos },
		{ name: "Egg Briyani", price: "₹150 - ₹220", image: eggBriyani },
	];

	const menuDataThree = [
		{ name: "Cup-Noodles", price: "₹45 - ₹60", image: cupNoodles },
		{ name: "Egg Fried Rice", price: "₹90 - ₹130", image: eggFriedRice },
	];

	const menuDataFour = [
		{ name: "Pepsi 330ml", price: "₹60 - ₹90", image: pepsiCan },
		{ name: "Diet Coke 300ml", price: "₹60 - ₹80", image: dietCoke },
		// { name: "Lime Soda", price: "₹50 - ₹100", image: limeSoda },
		{ name: "Appie Fizz 600ml", price: "₹60 - ₹80", image: appieFizz },
	];

	function createCard(item) {
		const card = document.createElement("div");
		card.classList.add("card");

		const img = document.createElement("img");
		img.src = item.image;
		img.classList.add("cardImg");

		const text = document.createElement("p");
		text.textContent = `${item.name} \n ${item.price}`;
		text.classList.add("cardText");

		card.append(img, text);
		return card;
	}

	// First Section
	headerOne.textContent = "Treat Yourself";
	const cardBarOne = document.createElement("div");
	cardBarOne.classList.add("cardBar");

	menuDataOne.forEach((item) => {
		const card = createCard(item);
		cardBarOne.append(card);
	});

	// Second Section
	headerTwo.textContent = "Street Food Run";
	const cardBarTwo = document.createElement("div");
	cardBarTwo.classList.add("cardBar");

	menuDataTwo.forEach((item) => {
		const card = createCard(item);
		cardBarTwo.append(card);
	});

	// Third Section
	headerThree.textContent = "End of the Month";
	const cardBarThree = document.createElement("div");
	cardBarThree.classList.add("cardBar");

	menuDataThree.forEach((item) => {
		const card = createCard(item);
		cardBarThree.append(card);
	});

	// Four Section
	headerFour.textContent = "Water Replacements";
	const cardBarFour = document.createElement("div");
	cardBarFour.classList.add("cardBar");

	menuDataFour.forEach((item) => {
		const card = createCard(item);
		cardBarFour.append(card);
	});

	contentDiv.append(
		headerOne,
		cardBarOne,
		headerTwo,
		cardBarTwo,
		headerThree,
		cardBarThree,
		headerFour,
		cardBarFour,
	);
};
