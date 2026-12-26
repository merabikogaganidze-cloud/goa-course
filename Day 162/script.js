// 1)
function name(name, city, ...rest){
    console.log(name,city)
    for(let i of rest){
        console.log(i)
    }
}

name("mero","kutaisi","qabqabi","khinkali")
name("merobi","tokio","mwvadi","fries")
name("merobiko","parda","mwvadebi","pica","shaurma")
// 1. ფუნქციას გადაეცი მომხმარებლის name და city, ხოლო დანარჩენი არგუმენტები(კერძები) Rest ოპერატორით შეინახე foods სიაში.
// 2. ფუნქციაში დაბეჭდე მომხმარებლის სახელი და ქალაქი.
// 3. for ციკლის გამოყენებით დაბეჭდე ყველა შეკვეთილი კერძი რაც სიაშია მოცემული.
// 4. ფუნქცია გამოიძახე მინიმუმ 3-ჯერ, ყოველ ჯერზე განსხვავებული რაოდენობის კერძებით

let student = [
  "Goga",
  17,
  "Tbilisi",
  "JavaScript",
  "Python",
  "React",
  "Node.js"
];

let {name,age,city,...rest}=product
console.log(rest)
for(let i of rest){
    console.log(i)
}
// მოთხოვნები:
// 1. დესტრუქციის გამოყენებით ცალკე ცვლადებში შეინახე მოსწავლის სახელი, ასაკი და ქალაქი.
// 2. დანარჩენი ელემენტები Rest ოპერატორის გამოყენებით შეინახე სიაში technologies.
// 3. დაბეჭდე მოსწავლის ინფორმაცია. (დაბეჭდე სიის სიგრძე რაც რესტმა მოგცა)
// 4. for ციკლით დაბეჭდე ყველა ტექნოლოგია.


// 3)
// let product = {
//   name: "Laptop",
//   brand: "Asus",
//   price: 2500,
//   color: "Black",
//   memory: "16GB",
//   storage: "512GB",
//   processor: "Intel i7"
// };

// let {name,brand,...rest}=product
// console.log(rest)
// console.log(Object.keys(rest))
// console.log(Object.values(rest))
// მოთხოვნები:
// 1. დესტრუქციის გამოყენებით ცალკე ცვლადებში შეინახე პროდუქტის სახელი და ფასი.
// 2. დანარჩენი თვისებები Rest ოპერატორის გამოყენებით შეინახე ობიექტში details.
// 3. დაბეჭდე პროდუქტის სახელი და ფასი.
// 4. Object.keys(ობიექტის სახელი)-ის გამოყენებით გამოიტანე details ობიექტის ყველა გასაღები.
// 5. Object.values(ობიექტის სახელი)-ის გამოყენებით გამოიტანე details ობიექტის ყველა მნიშვნელობა.