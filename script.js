// DOM query 1
let coffeeButton = document.getElementById("coffee-btn");

// DOM query 2
let matchaButton = document.getElementById("matcha-btn");

// DOM query 3
let resultBox = document.querySelector("#picker-result");
let pickedCafe = document.querySelector("#picked-cafe");
let pickedAddress = document.querySelector("#picked-address");
let pickedDrink = document.querySelector("#picked-drink");
let pickedLink = document.querySelector("#picked-link");

let coffeeSpots = [
  {
    name: "ENLY",
    address: "227 Mott St, New York, NY 10012 (Nolita)",
    drink: "Tiramisu Latte",
    link: "https://enlynyc.com/"
  },
  {
    name: "Poetica Coffee",
    address: "251 Smith St, Brooklyn, NY 11231 (Cobble Hill)",
    drink: "Honey Cardamom Latte",
    link: "https://www.poeticacoffee.com/"
  },
  {
    name: "Caffè Paradiso",
    address: "202 Elizabeth St, New York, NY 10012 (Nolita)",
    drink: "Salted Brown Butter Oat Latte",
    link: "https://www.cafeparadisonyc.com"
  }
];

let matchaSpots = [
  {
    name: "Aokō Matcha",
    address: "275 Bleecker St, New York, NY 10014 (West Village)",
    drink: "Strawberry Matcha Latte",
    link: "https://www.aokomatcha.com/"
  },
  {
    name: "12 Matcha",
    address: "54 Bond St, New York, NY 10012 (NoHo)",
    drink: "Ceremonial Uji Matcha Oat Latte",
    link: "https://www.12matcha.com/"
  },
  {
    name: "Matchaful",
    address: "184 Prince St, New York, NY 10012 (SoHo)",
    drink: "Vanilla Zen Latte",
    link: "https://www.matchaful.com/"
  }
];

function recommendSpot(type) {
  let list = type === "coffee" ? coffeeSpots : matchaSpots;
  let randomIndex = Math.floor(Math.random() * list.length);
  let chosen = list[randomIndex];

  pickedCafe.textContent = "Tomorrow's Spot: " + chosen.name;
  pickedAddress.textContent = "Address: " + chosen.address;
  pickedDrink.textContent = "Recommended Drink: " + chosen.drink;
  pickedLink.href = chosen.link;
  pickedLink.textContent = "Jump to " + chosen.name + " on Explore page →";

  if (type === "coffee") {
    resultBox.style.backgroundColor = "#f5ebe0";
    resultBox.style.borderColor = "#6f4e37";
    pickedCafe.style.color = "#4a3222";
  } else {
    resultBox.style.backgroundColor = "#e9f5db";
    resultBox.style.borderColor = "#3a6b35";
    pickedCafe.style.color = "#1f421c";
  }
}

if (coffeeButton) {
  coffeeButton.addEventListener("click", function () {
    recommendSpot("coffee");
  });
}

if (matchaButton) {
  matchaButton.addEventListener("click", function () {
    recommendSpot("matcha");
  });
}

let colorModeButton = document.querySelector("#modebutton");
let colorModeLabel = document.querySelector("#modelabel");
let pageBody = document.querySelector("body");

function toggleColorMode() {
  pageBody.classList.toggle("darkmode");
  pageBody.classList.toggle("lightmode");

  if (pageBody.classList.contains("darkmode")) {
    colorModeLabel.textContent = "Change Mode (Light)";
  } else {
    colorModeLabel.textContent = "Change Mode (Dark)";
  }
}

if (colorModeButton) {
  colorModeButton.addEventListener("click", toggleColorMode);
}