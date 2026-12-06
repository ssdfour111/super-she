let cardIds = [
    ["Lucretia Mott", 7, 2, 0, 1],
    ["Ida B. Wells", 3, 1, 0, 1],
    ["Alice Paul", 6, 0, 1, 1],
    ["Susan B. Anthony", 2, 0, 1, 1],
    ["Elizabeth Stanton", 7, 1, 1, 0],
    ["Lucy Stone", 6, 1, 0, 0],
    ["Matilda Gage", 1, 0, 1, 0],
    ["Sojourner Truth", 1, 0, 0, 1],
    ["Harriet Tubman", 4, 1, 0, 1],
    ["Frances Harper", 2, 0, 0, 1],
    ["Mary Terrell", 3, 1, 0, 0],
    ["Elizabeth Blackwell", 5, 1, 1, 0],
    ["Abigail Duniway", 2, 1, 1, 0],
    ["Frances Willard", 4, 1, 0, 1]
];
class Card {
    constructor(id) {
        this.id = id;
        this.info = cardIds[id-1];
        this.name = this.info[0];
        this.points = this.info[1];
        this.image = `assets/cards/${id}.png`;
        this.selected = false;
        this.cost = this.info.slice(2);
    }
}
export {cardIds,Card};