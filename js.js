import {cardIds,Card} from "./game_info.js";
let round = 1;
let cubes = 8;
let cards = [];
let playedCards = new Array(15).fill(null);
let cardDivs = [];
let tokenAmounts = new Map([
    ["Organization", 1],
    ["Rights", 1],
    ["Civil Disobedience", 1]
]);
let cardContainer = document.getElementById("card-container");
let amountCards = 0;
let selectedCard = null;
let previewCard = document.getElementById("preview-card");
const MAXCARDS_WIDTH = 7;
const MOBILE_MAX_RATIO = 1;
function isMobile() {
    return window.innerWidth / window.innerHeight < MOBILE_MAX_RATIO;
}
function windowSizeWarning() {
    if (isMobile()) {
        infoModal("This website is not formatted well for phones or similar screen ratios.");
    }
}
windowSizeWarning();
function roundCheck() {
    document.getElementById("round").textContent = round;
    document.getElementById("cubes").textContent = cubes;
    if (cubes === 0) {
        if (round >= 4) {
            infoModal(`You have no more action cubes. The game is over. Click OK to see your score.`).then(() => {
                let totalPoints = totalCardPoints(playedCards);
                infoModal(`Your total points: ${totalPoints}`);
            });
        } else {
            infoModal(`You have no more action cubes. The round is over. Click OK to start the next round.`).then(() => {
                round++;
                cubes = 9 - round;
                document.getElementById("round").textContent = round;
                document.getElementById("cubes").textContent = cubes;
                infoModal(`You have ${cubes} action cubes.`);
                resetHand();
            });
        }
    }
}
function resetGame() {
    round = 1;
    cubes = 8;
    cards = [];
    playedCards = new Array(15).fill(null);
    cardDivs = [];
    tokenAmounts = new Map([
        ["Organization", 1],
        ["Rights", 1],
        ["Civil Disobedience", 1]
    ]);
    for (let slot of document.querySelectorAll(".slot")) {
        slot.style.removeProperty("--slot-image");
    }
    cardContainer.replaceChildren();
    amountCards = 0;
    selectedCard = null;
    resetHand();
    updatePreview();
    updateTokenDisplay();
    roundCheck();
}
async function confirmModal(message) {
    let modal = document.createElement("div");
    modal.innerHTML = `
    <div id="background" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background-color: rgba(0, 0, 0, 0.4); display: flex; justify-content: center; align-items: center; z-index: 1000;">
        <div style="background-color: white; padding: 20px; border-radius: 5px; width: 320px;">
            <span style="float: right; cursor: pointer; font-size:24px;" id="modalClose" hidden>&times;</span>
            <p>${message}</p>
            <button id="modalYes" style="margin-top: 10px; margin-right: 10px;">Yes</button>
            <button id="modalNo" style="margin-top: 10px;">No</button>
        </div>
    </div>
    `;
    document.body.appendChild(modal);   
    // document.getElementById("modalClose").onclick = function () {
    //     document.body.removeChild(modal);
    //     console.log("Modal closed");
    //     return false;
    // };
    // document.getElementById("background").onclick = function (event) {
    //     if (event.target.id === "background") {
    //         document.body.removeChild(modal);
    //         console.log("Modal closed by clicking outside");
    //         return false;
    //     }
    // };
    document.getElementById("modalYes").focus();
    try {
        return await new Promise((resolve) => {

            document.getElementById("modalYes").onclick = function () {
                document.body.removeChild(modal);
                resolve(true);
            };
            document.getElementById("modalNo").onclick = function () {
                document.body.removeChild(modal);
                resolve(false);
            };
        });
    } finally {
        if (document.body.contains(modal)) {
            document.body.removeChild(modal);
        }
    }
}
async function infoModal(message) {
    let modal = document.createElement("div");
    modal.innerHTML = `
    <div id="background" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background-color: rgba(0, 0, 0, 0.4); display: flex; justify-content: center; align-items: center; z-index: 1000;">
        <div style="background-color: white; padding: 20px; border-radius: 5px; width: 320px;">
            <span style="float: right; cursor: pointer; font-size:24px;" id="modalClose" hidden>&times;</span>
            <p>${message}</p>
            <button id="modalOk" style="margin-top: 10px;">OK</button>
        </div>
    </div>
    `;
    document.body.appendChild(modal);
    // document.getElementById("modalClose").onclick = function () {
    //     document.body.removeChild(modal);
    // };
    // document.getElementById("background").onclick = function (event) {
    //     if (event.target.id === "background") {
    //         document.body.removeChild(modal);
    //     }
    // };
    document.getElementById("modalOk").focus();
    try {
        return await new Promise((resolve) => {

            document.getElementById("modalOk").onclick = function () {
                document.body.removeChild(modal);
                resolve();
            };
        });
    } finally {
        if (document.body.contains(modal)) {
            document.body.removeChild(modal);
        }
    }
}
function updateTokenDisplay() {
    for (let [type, amount] of tokenAmounts) {
        let valueElement = document.getElementById(type.toLowerCase().split(" ").join("-")+"-value");
        if (valueElement) {
            valueElement.textContent = amount;
        } else {
            console.error(`Token element for ${type} not found`);
        }
    }
}
function addToken(t, removeCube = true) {
    if (cubes < 1) {
        infoModal("Not enough action cubes to gain a token.");
        return false;
    }
    let type;
    switch (t) {
        case "o":
            type = "Organization";
            break;
        case "r":
            type = "Rights";
            break;
        case "d":
            type = "Civil Disobedience";
            break;
        default:
            console.error("Invalid token type");
            return false;
    }
    if (tokenAmounts.has(type)) {
        confirmModal(`Are you sure you want to use an action cube to gain a token of ${type}?`).then((answer) => {
            if (answer) {
                tokenAmounts.set(type, tokenAmounts.get(type) + 1);
                updateTokenDisplay();
                if (removeCube) {
                    cubes--;
                    roundCheck();
                }
                return true;
            } else {
                return false;
            }
        });
    } else {
        console.error("Token type not found in map");
        return false;
    }
}
function addCard(card, removeCube = true) {
    if (removeCube) {
        if (cubes < 1) {
            infoModal("Not enough action cubes to gain a card.");
            return;
        }
        confirmModal("Are you sure you want to use an action cube to gain a card?").then((answer) => {
            if (answer) {
                let c = new Card(card);
                cards.push(c);
                let newCard = document.createElement("div");
                cardDivs.push(newCard);
                newCard.classList.add("card");
                newCard.style.setProperty("--card-image", `url(${c.image})`);
                cardContainer.appendChild(newCard);
                amountCards++;
                checkMargin(amountCards);
                cubes--;
                roundCheck();
            } else {
                return;
            }
        });
    } else {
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
}
function resetHand() {
    cards = [];
    cardDivs = [];
    cardContainer.replaceChildren();
    for (let i = 0; i < 3; i++) {
        let randomCardId = Math.floor(Math.random() * cardIds.length) + 1;
        addCard(randomCardId, false);
    }
}
resetHand();
function removeCard() {
    if (selectedCard) {
        let index = cards.indexOf(selectedCard);
        cards.splice(index, 1);
        let cardDiv = cardDivs.splice(index, 1)[0];
        cardContainer.removeChild(cardDiv);
        amountCards--;
        checkMargin(amountCards);
        selectedCard = null;
        updatePreview();
    }
}
function checkMargin(c) {
    const DEFAULTMARGIN = 0;
    if (!cardContainer.firstElementChild) return;
    const CARDWIDTH = cardContainer.firstElementChild.getBoundingClientRect().width;
    let handWidth = Math.min(MAXCARDS_WIDTH * CARDWIDTH, cardContainer.clientWidth);
    let calculatedMargin = (c > 1) ? (c * CARDWIDTH - handWidth) / (c - 1) : 0;
    let margin = Math.max(DEFAULTMARGIN, calculatedMargin);
    for (let i of cardContainer.children) {
        i.style.marginRight = (i === cardContainer.lastElementChild) ? "0px" : `${-margin}px`;
    }
}
window.addEventListener("resize", () => {
    checkMargin(amountCards);
    windowSizeWarning();
});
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
        if (i) {
            total += i.points;
        }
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
    addCard(randomCardId, false);
});
document.getElementById("add-card-with-cube").addEventListener("click", () => {
    let randomCardId = Math.floor(Math.random() * cardIds.length) + 1;
    addCard(randomCardId, true);
});
document.getElementById("remove-card").addEventListener("click", () => {
    removeCard();
});
document.getElementById("test").addEventListener("click", async () => {
    let answer = await confirmModal("Are you sure you want to proceed?");
    if (answer) {
        console.log("User clicked Yes");
    } else {
        console.log("User clicked No");
    }
});
document.getElementById("org").addEventListener("click", () => {
    addToken("o", false);
});
document.getElementById("right").addEventListener("click", () => {
    addToken("r", false);
});
document.getElementById("disobedience").addEventListener("click", () => {
    addToken("d", false);
});
document.getElementById("next-round").addEventListener("click", () => {
    if (cubes > 0) {
        confirmModal(`You still have ${cubes} action cubes left. Are you sure you want to end the round?`).then((answer) => {
            if (answer) {
                cubes = 0;
                roundCheck();
            }
        });
    }
});
document.getElementById("reset-game").addEventListener("click", () => {
    confirmModal("Are you sure you want to reset the game?").then((answer) => {
        if (answer) {
            resetGame();
        }
    });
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
    selectedCard = clickedCard.classList.contains('active') ? cards[cardDivs.indexOf(clickedCard)] : null;
    cards[cardDivs.indexOf(clickedCard)].selected = clickedCard.classList.contains('active');
    updatePreview();
});
for (let button of document.querySelectorAll(".token-button")) {
    button.addEventListener("click", () => addToken(button.dataset.token));
}
for (let slot of document.querySelectorAll(".slot")) {
    slot.addEventListener("click", () => {
        let index = parseInt(slot.id.slice(4))-1;
        if (playedCards[index]) {
            infoModal(`Slot ${index+1} already has a card: ${playedCards[index].name}.`);
            return;
        }
        if (selectedCard) {
            let cost = selectedCard.cost;
            if (tokenAmounts.get("Organization") < cost[0] || tokenAmounts.get("Rights") < cost[1] || tokenAmounts.get("Civil Disobedience") < cost[2]) {
                infoModal(`Not enough tokens to place ${selectedCard.name}. Need: Organization: ${cost[0]>tokenAmounts.get("Organization") ? cost[0] - tokenAmounts.get("Organization") : 0}, Rights: ${cost[1]>tokenAmounts.get("Rights") ? cost[1] - tokenAmounts.get("Rights") : 0}, Civil Disobedience: ${cost[2]>tokenAmounts.get("Civil Disobedience") ? cost[2] - tokenAmounts.get("Civil Disobedience") : 0}.`);
                return;
            }
            confirmModal(`Are you sure you want to place ${selectedCard.name} in this slot?`).then((answer) => {
                if (answer) {
                    for (let i = 0; i < cost.length; i++) {
                        tokenAmounts.set(["Organization", "Rights", "Civil Disobedience"][i], tokenAmounts.get(["Organization", "Rights", "Civil Disobedience"][i]) - cost[i]);
                    }
                    updateTokenDisplay();
                    let tempCard = new Card(selectedCard.id);
                    tempCard.selected = false;
                    playedCards[index] = tempCard;
                    console.log(`Placed ${selectedCard.name} in slot ${index}`);
                    removeCard();
                    slot.style.setProperty("--slot-image", `url(${tempCard.image})`);
                    selectedCard = null;
                    roundCheck();
                }
            });
        }
    });
}