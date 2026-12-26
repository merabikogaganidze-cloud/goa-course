// let obj = {   
//     name: "Nika",
//     age: 20,
//     balance: 1500,
//     bonus: 200,
//     active: true
// };

// for(let i in obj){
//     if(typeof obj[i] === "number"){
//         obj[i] += 10
//     }

//     else if(typeof obj[i] === "string"){
//         console.log(obj[i].toUpperCase())
//     }

//     else if(typeof obj[i] === "boolean"){
//         console.log(obj[i])
//     }
// }
// console.log(obj)
// // მოთხოვნები:
// // 1. გამოიყენე for...in ობიექტის ყველა თვისებაზე გადასავლელად.
// // 2. თუ მნიშვნელობა რიცხვია, დაუმატე მას 10.
// // 3. თუ მნიშვნელობა სტრინგია, გამოიტანე დიდი ასოებით.
// // 4. თუ მნიშვნელობა Boolean-ია, გამოიტანე უცვლელად.
// // 5. ბოლოს გამოიტანე განახლებული ობიექტი.


// let players = [
//     { name: "Goga", level: 12, wins: 8, losses: 3 },
//     { name: "Nika", level: 7, wins: 4, losses: 6 },
//     { name: "Ana", level: 15, wins: 12, losses: 2 },
//     { name: "Luka", level: 9, wins: 6, losses: 4 }
// ];


// // მოთხოვნები:
// // 1. გამოიტანე ყველა მოთამაშის ინფორმაცია.
// // 2. იპოვე მოთამაშე, რომელსაც ყველაზე მეტი მოგება აქვს.
// // 3. დაითვალე ყველა მოთამაშის მოგებების საერთო რაოდენობა.
// // 4. გამოიტანე მოთამაშეები, რომელთა მოგებების რაოდენობა წაგებების რაოდენობაზე მეტია.
// // 5. თუ მოთამაშეს 10 ან მეტი მოგება აქვს, მისი level გაზარდე 2-ით.
// // 6. ბოლოს გამოიტანე განახლებული მოთამაშეების ინფორმაცია.

// let sum = 0
// for(let i of players){
//     console.log(i)
//     sum += i.wins
//     if(i.wins > i.losses){
//         console.log(i)
//     }

//     if(i.wins >= 10){
//         i.level += 2
//     }
// }

// console.log(players)

let users = [
    { name: "Goga", balance: 1500, isActive: true },
    { name: "Nika", balance: 800, isActive: false },
    { name: "Ana", balance: 2500, isActive: true },
    { name: "Luka", balance: 400, isActive: true },
    { name: "Mariam", balance: 1800, isActive: false }
];


// მოთხოვნები:
// 1. filter()-ით მიიღე აქტიური მომხმარებლები.
// 2. map()-ით შექმენი ახალი მასივი, სადაც ყველა მომხმარებლის ბალანსი 10%-ით არის გაზრდილი. თავდაპირველი ობიექტები არ შეცვალო.
// 4. find()-ით იპოვე პირველი მომხმარებელი, რომლის ბალანსიც 2000-ზე მეტია.
// 5. some()-ით შეამოწმე, არსებობს თუ არა არააქტიური მომხმარებელი, რომლის ბალანსიც 1000-ზე მეტია.
// 6. every()-ით შეამოწმე, ყველა მომხმარებელს აქვს თუ არა დადებითი ბალანსი.
let newUsers = users.filter(item =>{
    if(item.isActive === true){
        return item
    }
})
console.log(newUsers)

let newerUsers = users.map(item => {
    return item.balance += 10
})

console.log(newerUsers)

let evenNewerUsers = users.find(item =>{
    return item.balance > 2000
})

console.log(evenNewerUsers)

let somehowEvenNewerUsers = users.some(item =>{
    return item.balance > 1000 && item.isActive === false
})

console.log(somehowEvenNewerUsers)

let thisIsToMuch = users.every(item =>{
    return item.balance > 0
})

console.log(thisIsToMuch)