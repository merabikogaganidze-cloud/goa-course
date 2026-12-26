// შექმენით ობიექტი სადაც იქნება ორი proivacy მეთოდი მაინც,თქვენი დვალებაა სეტერების გამოყენებით შეცვალოთ ეს მნიშნველობები ახალი მნშვნელობებით და შემდეგ გეთერის დახმარებით გამოიტანოთ, 
// დაგჭირდებათ ორი სეტერი და ორი გეთერი
let saertod_araris_153_davalebidan = {
    _name: "Dragon",
    _health: 75,


    set namer(newname){
        this._name = newname
    },

    set powerr(num) {
        this._health = num
    },

    get is() {
        return this._name
    },

    get isss() {
        return this._powerr
    }
};
saertod_araris_153_davalebidan.namer = "el pato"
saertod_araris_153_davalebidan.powerr = 0
console.log(saertod_araris_153_davalebidan.namer)
console.log(saertod_araris_153_davalebidan.powerr)