let cardIds = [
    ["Lucretia Mott", 7],
    ["Ida B. Wells", 3],
    ["Alice Paul", 6],
    ["Susan B. Anthony", 2],
    ["Elizabeth Stanton", 7],
    ["Lucy Stone", 6],
    ["Matilda Gage", 1],
    ["Sojourner Truth", 1],
    ["Harriet Tubman", 4],
    ["Frances Harper", 2],
    ["Mary Terrell", 3],
    ["Elizabeth Blackwell", 5],
    ["Abigail Duniway", 2],
    ["Frances Willard", 4]
];
class Card {
    constructor(id) {
        this.info = cardIds[id-1];
        this.name = this.info[0];
        this.points = this.info[1];
        this.image = `assets/cards/${id}.png`;
        this.selected = false;
    }
}
export {cardIds,Card};