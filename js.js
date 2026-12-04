import {cardIds,Card} from "./game_info.js";
let cards = [];
let cardDivs = [];
let cardContainer = document.getElementById("card-container");
let amountCards = 0;
let previewCard = document.getElementById("preview-card");
const MAXCARDS_WIDTH = 7;
function addCard(card) {
    let c = new Card(card);
    cards.push(c);
    let newCard = document.createElement("div");
    cardDivs.push(newCard);
    newCard.classList.add("card");
    newCard.style.setProperty("--card-image", `url(${c.image})`);
    cardContainer.appendChild(newCard);
    amountCards++;
    checkMargin(amountCards);
}
function checkMargin(c) {
    const DEFAULTMARGIN = 0;
    const CARDWIDTH = 217.2;
    let handWidth = Math.min(MAXCARDS_WIDTH * CARDWIDTH, cardContainer.clientWidth);
    let calculatedMargin = (c > 1) ? (c * CARDWIDTH - handWidth) / (c - 1) : 0;
    let margin = Math.max(DEFAULTMARGIN, calculatedMargin);
    for (let i of cardContainer.children) {
        i.style.marginRight = `${-margin}px`;
    }
}
window.addEventListener("resize", () => checkMargin(amountCards));
function updatePreview() {
    let selectedCard = cards.find((c) => c.selected);
    if (selectedCard) {
        previewCard.style.setProperty("--card-image", `url(${selectedCard.image})`);
    } else {
        previewCard.style.setProperty("--card-image", "url('assets/cards/blank.png')");
    }
}
function totalCardPoints(list) {
    let total = 0;
    for (let i of list) {
        total += i.points;
    }
    return total;
}
function openTab(clickedButton) {
    for (let content of document.querySelectorAll(".tabcontent")) {
        content.classList.toggle("active", content.id === clickedButton.dataset.tab);
    }
    for (let button of document.querySelectorAll(".tablinks")) {
        button.classList.toggle("active", button === clickedButton);
    }
}
for (let button of document.querySelectorAll(".tablinks")) {
    button.addEventListener("click", () => openTab(button));
}
document.getElementById("add-card").addEventListener("click", () => {
    let randomCardId = Math.floor(Math.random() * cardIds.length) + 1;
    addCard(randomCardId);
});
cardContainer.addEventListener('click', (event) => {
    const clickedCard = event.target.closest('.card');
    if (!clickedCard) return;
        const currentActive = cardContainer.querySelector('.card.active');
    if (currentActive && currentActive !== clickedCard) {
        currentActive.classList.remove('active');
        cards[cardDivs.indexOf(currentActive)].selected = false;
    }
    clickedCard.classList.toggle('active');
    cards[cardDivs.indexOf(clickedCard)].selected = clickedCard.classList.contains('active');
    updatePreview();
});
document.getElementById("test").addEventListener("click", () => {
    for (let i of document.getElementsByClassName("slot")) {
        i.style.setProperty("--slot-image", `url('assets/cards/${parseInt(Array.from(i.id).slice(4).join(""))%13+1}.png')`);
    }
});