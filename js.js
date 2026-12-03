import {cardIds,Card} from "./game_info.js";
let cards = [];
let cardContainer = document.getElementById("card-container");
let amountCards = 0;
const MAXCARDS_WIDTH = 6;
function addCard(card) {
    let c = new Card(card);
    cards.push(c);
    let newCard = document.createElement("div");
    newCard.classList.add("card");
    newCard.style.setProperty("--card-image", `url(${c.image})`);
    cardContainer.appendChild(newCard);
    amountCards++;
    checkMargin(amountCards);
}
function checkMargin(c) {
    const DEFAULTMARGIN = 0;
    let calculatedMargin = (c > 1) ? ((c - MAXCARDS_WIDTH) * 211.2) / (c - 1) : 0;
    let margin = Math.max(DEFAULTMARGIN, calculatedMargin);
    for (let i of cardContainer.children) {
        i.style.marginRight = `${-margin}px`;
    }
}
function totalCardPoints(list) {
    let total = 0;
    for (let i of list) {
        total += i.points;
    }
    return total;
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
    }
    clickedCard.classList.toggle('active');
});