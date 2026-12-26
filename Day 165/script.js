// // 1)let users = ["Goga", "Nika", "Ana", "Luka", "Mari"];

// // 1. გამოიყენეთ Array Destructuring და გამოიტანეთ პირველი ორი მომხმარებელი.
// // 2. დანარჩენი მომხმარებლები შეინახეთ ცალკე მასივში Rest-ის გამოყენებით.
// // 3. შექმენით ახალი მასივი Spread-ის გამოყენებით, სადაც პირველი ელემენტი იქნება "Admin", შემდეგ კი ყველა ძველი მომხმარებელი.
// // 4. შექმენით ფუნქცია, რომელიც Rest-ის საშუალებით მიიღებს რამდენიმე სახელს და დააბრუნებს მათ ერთ მასივად.
// let users = ["Goga", "Nika", "Ana", "Luka", "Mari"];

// let [user, user2, ...otherusers] = users;

// let adminUsers = ["admin", ...users];

// function createusers(...names) {
//   return names;
// }

// // 2)let student = {
// //     name: "Nika",
// //     age: 17,
// //     city: "Tbilisi",
// //     grade: 10,
// //     subject: "JavaScript"
// // };

// // 1. Object Destructuring-ის გამოყენებით გამოიტანეთ name და age.
// // 2. city გადაარქვით ახალ ცვლადს location.
// // 3. დანარჩენი თვისებები შეინახეთ ცალკე ობიექტში Rest-ის გამოყენებით.
// // 4. Spread-ის გამოყენებით შექმენით ახალი ობიექტი, სადაც სტუდენტის ასაკი იქნება 18, ხოლო დანარჩენი მონაცემები უცვლელი.
// // 5. შექმენით ფუნქცია, რომელიც Rest-ის გამოყენებით მიიღებს დამატებით ინფორმაციას და Spread-ის საშუალებით გააერთიანებს მას სტუდენტის ობიექტთან.
// let student = {
//   name: "Nika",
//   age: 17,
//   city: "Tbilisi",
//   grade: 10,
//   subject: "JavaScript",
// };

// let {
//   name: studentname,
//   age: studentage,
//   city: location,
//   ...studentInfo
// } = student;

// let updatedstudent = {
//   ...student,
//   age: 18,
// };

// // 3)შექმენით ორი მასივი:
// // let products1 = ["Laptop", "Mouse", "Keyboard"];
// // let products2 = ["Monitor", "Headphones", "Phone"];

// // 1. Spread-ის გამოყენებით გააერთიანეთ ორივე მასივი.
// // 2. Destructuring-ის გამოყენებით გამოიტანეთ პირველი სამი პროდუქტი.
// // 3. დანარჩენი პროდუქტები შეინახეთ ცალკე მასივში Rest-ის გამოყენებით.
// // 4. შექმენით ფუნქცია, რომელიც მიიღებს რამდენიმე ახალ პროდუქტს Rest-ის საშუალებით.
// // 5. ფუნქციამ Spread-ის გამოყენებით უნდა გააერთიანოს ძველი და ახალი პროდუქტები.
// let products1 = ["Laptop", "Mouse", "Keyboard"];
// let products2 = ["Monitor", "Headphones", "Phone"];

// let allproducts = [...products1, ...products2];

// let [product1, product2, product3, ...otherproducts] = allproducts;

// function addnewproducts(...newproducts) {
//   return [...allproducts, ...newproducts];
// }

// 4)let user = {
//     username: "Goga",
//     password: "12345",
//     email: "goga@gmail.com",
//     age: 20,
//     country: "Georgia",
//     profession: "Developer"
// };

// 1. Destructuring-ის გამოყენებით გამოიტანეთ username და email.
// 2. password გადაარქვით userPassword.
// 3. დანარჩენი თვისებები შეინახეთ Rest-ის გამოყენებით.
// 4. Spread-ის გამოყენებით შექმენით ახალი ობიექტი, სადაც:
//    - username იქნება "Nika".
//    - age იქნება 25.
//    - profession იქნება "Designer".
//    - დანარჩენი მონაცემები უცვლელი დარჩება.
// 5. შექმენით ფუნქცია updateUser, რომელიც მიიღებს არსებულ ობიექტს და Rest-ის საშუალებით დამატებით ცვლილებებს. ფუნქციამ უნდა დააბრუნოს განახლებული ობიექტი Spread-ის გამოყენებით.
let user = {
  username: "Goga",
  password: "12345",
  email: "goga@gmail.com",
  age: 20,
  country: "Georgia",
  profession: "Developer",
};

let { username, email, password: userpassword, ...otherinfo } = user;

let newuser = {
  ...user,
  username: "Nika",
  age: 25,
  profession: "Designer",
};

function updateuser(user, ...changes) {
  return {
    ...user,
    ...changes,
  };
}

// 5)let games = [
//     "Minecraft",
//     "GTA V",
//     "FIFA",
//     "Fortnite",
//     "CS2"
// ];

// let newGames = [
//     "RDR2",
//     "Valorant",
//     "Cyberpunk"
// ];

// შეასრულეთ შემდეგი დავალებები:
// 1. Spread-ის გამოყენებით გააერთიანეთ ორივე მასივი.
// 2. Destructuring-ით გამოიტანეთ პირველი, მეორე და მესამე თამაში.
// 3. დანარჩენი თამაშები შეინახეთ Rest-ის გამოყენებით.
// 4. შექმენით ფუნქცია addGames, რომელიც Rest-ის გამოყენებით მიიღებს ნებისმიერ რაოდენობის თამაშს.
// 5. ფუნქციამ უნდა დააბრუნოს ახალი მასივი, რომელშიც გაერთიანებული იქნება არსებული და დამატებული თამაშები.
// 6. შექმენით ფუნქცია showGames, რომელსაც გადაეცემა თამაშების მასივი Destructuring-ის გამოყენებით პარამეტრებში და გამოიტანს პირველ თამაშს, მეორე თამაშს და დანარჩენ თამაშებს ცალკე.
let games = ["Minecraft", "GTA V", "FIFA", "Fortnite", "CS2"];

let newgames = ["RDR2", "Valorant", "Cyberpunk"];

let allgames = [...games, ...newgames];

let [game1, game2, game3, ...othergames] = allgames;

function addgames(...games) {
  return [...allgames, ...games];
}

function showgames([firstgame, secondgame, ...restgames]) {
  console.log(firstgame);
  console.log(secondgame);
  console.log(restgames);
}

showgames(allgames);
