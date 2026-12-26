// 1)
let scores = [45, 67, 32, 89, 54, 71, 38, 90];
scores.forEach(item => {
    if(item < 50){
        console.log("Failed")
    }

    if(item >= 50){
        console.log("Passed")
    }
})
// .forEach()-ის გამოყენებით:

// დაბეჭდე თითოეული ქულა;
// თუ ქულა 50-ზე ნაკლებია, დაბეჭდე "Failed";
// თუ 50 ან მეტია, დაბეჭდე "Passed".

let names = ["goga", "nika", "luka", "ana", "giorgi"];

// .forEach()-ის გამოყენებით დაბეჭდე თითოეული სახელი ასე:

// 1. GOGA
// 2. NIKA
// 3. LUKA
// ...

// გამოიყენე .toUpperCase().
names.forEach((item,index)=>{
    console.log((index+1).toString() + ": " + item)
})
let prices = [20, 35, 50, 80, 120, 200];


// .map()-ით შექმენი ახალი მასივი, სადაც ყველა ფასი გაზრდილი იქნება 20-ით.
let array = prices.map(item => {
    return item + 20
})
    
console.log(array)
// 4)დავალება 7 — რიცხვების გაფილტვრა

let numbers = [12, 45, 7, 89, 23, 56, 91, 34, 18];

// .filter()-ის გამოყენებით დატოვე მხოლოდ ის რიცხვები, რომლებიც:

// 20-ზე მეტია და 80-ზე ნაკლები.
let numbero = numbers.filter(item=>{
    return item > 20 && item < 80
})

console.log(numbero)


let names2 = ["Giorgi", "Ana", "Alexander", "Nika", "Gabriel", "Luka"];

// .filter()-ით დატოვე მხოლოდ ის სახელები, რომელთა სიგრძეც 5 ან მეტია.
let something = names.filter(item=>{
    if(item.length > 5){
        return item
    }
})

console.log(something)
let words = ["apple", "banana", "avocado", "orange", "apricot", "grape"];

// .filter()-ის გამოყენებით დატოვე მხოლოდ ის სიტყვები, რომლებიც იწყება "a" ასოთი.
let something2 = names.filter(item=>{
    if(item.startsWith("a")){
        return item
    }
})

console.log(something2)
let numbers2 = [12, 18, 25, 31, 45, 60, 72];

// .findIndex()-ით იპოვე პირველი რიცხვის ინდექსი, რომელიც 40-ზე მეტია.
let something3 = names.findIndex(item=>{
    if(item > 40){
        return item
    }
})

console.log(something3)
let names3 = ["Nika", "Giorgi", "Ana", "Luka", "Saba", "Goga"];
let something4 = names.findIndex(item=>{
    if(item === "saba"){
        return item
    }

})
// .findIndex()-ის გამოყენებით იპოვე "Saba"-ს ინდექსი.

// დამატებითი პირობა: თუ ასეთი სახელი არ არსებობს, დაბეჭდე:

// Name not found
let numbers3 = [15, 22, 8, 4, -3, 17, -9, 30];

// .findIndex()-ით იპოვე პირველი უარყოფითი რიცხვის ინდექსი.
let something5 = numbers3.findIndex(item=>{
    if(item < 0){
        return item
    }
})
// 10)დავალება 13 — ყველა რიცხვის ჯამი

// let numbers = [15, 8, 23, 42, 7, 19];

// .reduce()-ის გამოყენებით იპოვე ყველა რიცხვის ჯამი.
let numbersk = [15, 8, 23, 42, 7, 19];

let sum = numbersk.reduce((acc, c) => {
    return acc + c
})

console.log(sum)
// 11)let numbers = [12, 7, 18, 5, 22, 31, 40, 9];

// .reduce()-ის გამოყენებით დაითვალე მხოლოდ ლუწი რიცხვების ჯამი.

let numbirso = [5, 12, 18, 7, 24, 31, 40, 9, 16];


let sumb= numbirso.reduce((acc, c) => {
    if (c % 2 == 0) {
       acc += c
    }
    console.log(acc)
})

console.log(sumb)
// გამოიყენე .filter() და .map(), რომ:

// დატოვო მხოლოდ ლუწი რიცხვები;
// შემდეგ თითოეული გაამრავლო 3-ზე;
// საბოლოოდ დაბეჭდო ახალი მასივი.

// 13)let numbers = [10, 25, 40, 15, 60, 7, 80, 13];

// გამოიყენე .filter() და .reduce():

// დატოვე მხოლოდ 20-ზე მეტი რიცხვები;
// იპოვე მათი ჯამი.

// 14)let numbers = [5, 12, 7, 20, 33, 40, 15, 8, 50];

// ერთ დავალებაში გამოიყენე:

// .filter()
// .map()
// .reduce()

// პირობები:

// დატოვე მხოლოდ ლუწი რიცხვები;
// თითოეული ლუწი რიცხვი გაამრავლე 2-ზე;
// მიღებული რიცხვების ჯამი დაითვალე.
let numbersn = [10, 25, 40, 15, 60, 7, 80, 13]

let sumn = numbersn.filter(number => number > 20).reduce((acc, c) => {
        return acc + c
    })

console.log(sumn)
// 15)let numbers = [4, 11, 18, 25, 32, 47, 54, 61];
// .findIndex()-ით იპოვე პირველი რიცხვის ინდექსი, რომელიც 30-ზე მეტია.
// .filter()-ით შექმენი ახალი მასივი, სადაც დარჩება მხოლოდ 20-ზე მეტი რიცხვები.
// ორივე შედეგი დაბეჭდე.

let indexy = numbersn .findIndex(number => {
number > 30
})

let newNumbers = numbersn .filter(number => number > 20)

console.log(indexy);
console.log(numbersn)