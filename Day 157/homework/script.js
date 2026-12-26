// 1)
let user = ["Goga", "Chalauri", 22, "Georgia", "Tbilisi"];

let [namer, surname, , , city] = user;

console.log(namer);
console.log(surname);
console.log(city);

// დავალება:
// - დესტრუქციის გამოყენებით შეინახეთ სახელი და გვარი ცალკე ცვლადებში.
// - გამოტოვეთ ასაკი და ქვეყანა.
// - შეინახეთ მხოლოდ ქალაქი.
// - დაბეჭდეთ სახელი, გვარი და ქალაქი.

// 2)
let product = ["Laptop", 2500, "Electronics", 2, "HP"];

let [productt, price, , quantity, brand] = product;

console.log(productt);
console.log(price);
console.log(quantity);
console.log(brand);

// დავალება:
// - შეინახეთ პროდუქტის სახელი და ფასი.
// - გამოტოვეთ კატეგორია.
// - შეინახეთ რაოდენობა და ბრენდი.
// - დაბეჭდეთ მიღებული ცვლადები.

// 3)let athlete = ["Nika", 18, "Football", 95, 12, "Georgia"];
let athlete = ["Nika", 18, "Football", 95, 12, "Georgia"];

let [namek, , , points, goals] = athlete;

console.log(namek);
console.log(score);
console.log(goals);

// დავალება:
// - შეინახეთ სპორტსმენის სახელი.
// - გამოტოვეთ ასაკი და სპორტის სახეობა.
// - შეინახეთ ქულა და გატანილი გოლების რაოდენობა.
// - გამოტოვეთ ქვეყანა.
// - დაბეჭდეთ ყველა შენახული მნიშვნელობა.

// 4)
let movie = [
  "Interstellar",
  2014,
  "Sci-Fi",
  169,
  8.7,
  "Christopher Nolan(goated",
];

let [name, year, , duration, , director] = movie;

console.log("movie: " + movieName);
console.log("mear: " + year);
console.log("duration: " + duration + " minutes");
console.log("director: " + director);
// დავალება:
// - შეინახეთ ფილმის სახელი და გამოშვების წელი.
// - გამოტოვეთ ჟანრი.
// - შეინახეთ ხანგრძლივობა.
// - გამოტოვეთ რეიტინგი.
// - შეინახეთ რეჟისორის სახელი.
// - დაბეჭდეთ ინფორმაცია შემდეგი ფორმით:
// Movie: Interstellar
// Year: 2014
// Duration: 169 minutes
// Director: Christopher Nolan

// 5)
let character = ["Shadow", 100, 80, 15, 5, "Warrior", true];

let [namee, health, energy, , level, , isAlive] = character;

console.log(namee);
console.log(health);
console.log(energy);
console.log(level);
console.log(isAlive);

// დავალება:
// - შეინახეთ პერსონაჟის სახელი.
// - შეინახეთ მისი Health და Energy.
// - გამოტოვეთ Damage.
// - შეინახეთ Level.
// - გამოტოვეთ პერსონაჟის კლასი.
// - შეინახეთ ბოლო მნიშვნელობა, რომელიც განსაზღვრავს პერსონაჟი ცოცხალია თუ არა.
// - დაბეჭდეთ ყველა შენახული მნიშვნელობა.

// 6)let student = ["Ana", "Beridze", 17, "JavaScript", 95, "Tbilisi", "GOA"];

// დავალება:
// - გამოიყენეთ მხოლოდ ერთი დესტრუქციის ოპერაცია.
// - შეინახეთ სახელი და გვარი.
// - გამოტოვეთ ასაკი.
// - შეინახეთ პროგრამირების ენა და ქულა.
// - გამოტოვეთ ქალაქი.
// - შეინახეთ სასწავლებლის სახელი.
// - მიღებული ცვლადებით დაბეჭდეთ წინადადება:
// Ana Beridze studies JavaScript at GOA and got 95 points.

let student = ["Ana", "Beridze", 17, "JavaScript", 95, "Tbilisi", "GOA"];

let [nameee, surnameee, , language, score, , school] = student;

console.log(
  `${nameee} ${surnameee} studies ${language} at ${school} and got a ${score}.`,
);

// =====ქვემოთ მოცემულ დავალებებში დაგჭირდებათ დესტრუქციის დროს ცვლადის სახელის შეცვლის თვისება====
// 7)
let user2 = {
  firstNamey: "Goga",
  lastNamey: "Chalauri",
  agey: 22,
  cityy: "Tbilisi",
  countryy: "Georgia",
};

let { firstNamey: nameeee, lastNamey, age: userAge, cityy, countryy } = user2;

// დავალება:
// - დესტრუქციის გამოყენებით შეინახეთ სახელი და გვარი.
// - firstName შეინახეთ ცვლადში სახელად name.
// - age შეინახეთ ცვლადში სახელად userAge.
// - დანარჩენი ორი მნიშვნელობა შეინახეთ ჩვეულებრივი სახელებით.
// - დაბეჭდეთ ყველა ცვლადი.

// 8)
let producttt = {
  title: "Gaming Laptop",
  priceE: 3500,
  brand: "Asus",
  category: "Electronics",
  stock: 12,
};

let {
  title: productName,
  priceE,
  brand: manufacturer,
  stock,
  quantityy,
} = user2;
// დავალება:
// - title შეინახეთ ცვლადში სახელად productName.
// - price შეინახეთ ჩვეულებრივად.
// - brand შეინახეთ ცვლადში სახელად manufacturer.
// - stock შეინახეთ ცვლადში სახელად quantity.
// - დაბეჭდეთ მიღებული ინფორმაცია.

// 9)let student = {
//     name: "Nika",
//     surname: "Beridze",
//     subject: "JavaScript",
//     score: 92,
//     attendance: 85,
//     group: "Group 50"
// };

let studentt = {
  namettt: "Nika",
  surnamettt: "Beridze",
  subjecttt: "JavaScript",
  scorett: 92,
  attendance: 85,
  group: "Group 50",
};

let {
  namettt: studentName,
  surnamettt: studentSurname,
  subjecttt,
  scorett,
  attendance: attendanceRate,
} = student;

// - სახელი შეინახეთ ცვლადში სახელად studentName.
// - გვარი შეინახეთ ცვლადში სახელად studentSurname.
// - საგანი და ქულა შეინახეთ ჩვეულებრივი სახელებით.
// - attendance შეინახეთ ცვლადში სახელად attendanceRate.
// - დაბეჭდეთ წინადადება:
// Nika Beridze got 92 points in JavaScript.

let car = {
  model: "BMW M5",
  yeark: 2023,
  color: "Black",
  speed: 320,
  price: 95000,
  fuel: "Petrol",
};
let {
  model: carModel,
  yeark,
  color,
  speed: maxSpeed,
  price: carPrice,
  fuel,
} = car;
// დავალება:
// - model შეინახეთ ცვლადში სახელად carModel.
// - წელი და ფერი შეინახეთ ჩვეულებრივად.
// - speed შეინახეთ ცვლადში სახელად maxSpeed.
// - price შეინახეთ ცვლადში სახელად carPrice.
// - საწვავის ტიპი შეინახეთ ჩვეულებრივად.
// - დაბეჭდეთ ყველა მნიშვნელობა.

// 11)
let characterr = {
  name: "Shadow",
  health: 100,
  enerrgy: 80,
  damage: 25,
  level: 5,
  weapon: "Sword",
};
let {
  name: heroName,
  health: hp,
  enerrgy,
  damage,
  level: heroLevel,
  weapon,
} = character;
// დავალება:
// - სახელი შეინახეთ ცვლადში სახელად heroName.
// - health შეინახეთ ცვლადში სახელად HP.
// - Energy და Damage შეინახეთ ჩვეულებრივად.
// - level შეინახეთ ცვლადში სახელად heroLevel.
// - იარაღი შეინახეთ ჩვეულებრივად.
// - დაბეჭდეთ პერსონაჟის სრული ინფორმაცია.
