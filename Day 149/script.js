// 1)შექმენით სია სადაც იქნება მხოლოდ რიცხვები , თქვენი დავალებაა კონსოლში გამოიტანოთ მხოლოდ ისეთი რიცხვები რომელიც არის ლუწი და ასევე მეტი 10 ზე --> for of
let sia = [1, 254345353535453534, 3, 4, 5, 6, 7, 8, 9, 10];
for (let x of sia) {
  if (x % 2 == 0 && x > 10) {
    console.log(x);
  }
}
let sia2 = ["meererer", "gf", "sdg", "fg", "dsfg", "rjtrgsn", "aefrg"];
for (let y of sia) {
  if (y.length > 5) {
    console.log(y);
  }
}
// 2)შექმენით მასივი სტრინგებით,გამოიტანე მხოლოდ ის ელემენტბეი რომლის სიგრძე მეტია 5 ზე --> for of

// 3)
products = [
  { name: "Laptop", price: 1500, quantity: 5, rating: 4.8 },
  { name: "Phone", price: 900, quantity: 10, rating: 4.5 },
  { name: "Headphones", price: 250, quantity: 15, rating: 4.2 },
  { name: "Keyboard", price: 120, quantity: 8, rating: 4.6 },
  { name: "Monitor", price: 700, quantity: 3, rating: 4.9 },
];

// გადაუარე ამ მასივს forEach იტერატორით გა გამოიტანეთ მხოლოდ ისეთი ფასი რომელიც მეტია 800 ზე

// გადაუარე კიდევ მეორედ ამ მასივს და გამოიტანე მხოლოდ პეოდუქტის სახელები

products.forEach((i) => {
  if (i.price > 800) {
    console.log(i.price);
  }
});
