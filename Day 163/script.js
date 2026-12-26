// // let user = {
// //     firstName: "Goga",
// //     lastName: "Chalauri",
// //     age: 20,
// //     city: "Tbilisi",
// //     "favorite game": "Minecraft",
// //     "phone number": "555123456"
// // }

// // // შეასრულეთ შემდეგი მოქმედებები:
// // // 1. Object Destructuring-ის გამოყენებით გამოიტანეთ firstName, lastName და age.
// // // 2. Destructuring-ის დროს "favorite game"-ს შეუცვალეთ ცვლადის სახელი და შეინახეთ game ცვლადში.
// // // 3. Destructuring-ის დროს Rest-ის გამოყენებით შეინახეთ დარჩენილი ყველა property ცალკე ობიექტში სახელად otherInfo.
// // // 4. Spread-ის გამოყენებით შექმენით ახალი ობიექტი updatedUser, რომელშიც შეიტანთ ყველა ძველ მონაცემს.
// // // 5. ახალ ობიექტში შეცვალეთ city მნიშვნელობა "Batumi"-თი.
// // // 6. დაამატეთ ახალი property country, მნიშვნელობით "Georgia".
// // // 7. ძველი ობიექტი უცვლელი უნდა დარჩეს.
// // // 8. საბოლოოდ გამოიტანეთ ორივე ობიექტი.

// // let {
// //     firstName,
// //     lastName,
// //     age,
// //     "favourite game":game,
// //     ...otherInfo
// // } = user;

// //

// // let updatedUser = {
// //     ...user,
// //     city: "Batumi",
// //     country: "Georgia"
// // };

// //

// // 2)
// let orders = [
//     "Laptop",
//     1500,
//     "Mouse",
//     50,
//     "Keyboard",
//     100,
//     "Monitor",
//     700
// ]

// // შეასრულეთ შემდეგი მოქმედებები:
// // 1. Array Destructuring-ის გამოყენებით გამოიტანეთ პირველი ორი ელემენტი.
// // 2. შემდეგი ორი ელემენტი შეინახეთ ცალკე ცვლადებში.
// // 3. Rest-ის გამოყენებით შეინახეთ მასივის ყველა დარჩენილი ელემენტი otherOrders მასივში.
// // 4. Spread-ის გამოყენებით შექმენით ახალი მასივი newOrders.
// // 5. ახალ მასივში დასაწყისში დაამატეთ "Headphones" და 200.
// // 6. ბოლოში დაამატეთ "Webcam" და 300.
// // 7. ძველი მასივი არ უნდა შეიცვალოს.
// // 8. გამოიტანეთ ორივე მასივი.

// let [order1, price1, order2, price2, ...otherOrders] = orders;

//

// let newOrders = [
//     "Headphones",
//     200,
//     ...orders,
//     "Webcam",
//     300
// ];

// // 3)
// let player = {
//     username: "Shadow",
//     level: 25,
//     score: 4500,
//     city: "Tbilisi"
// }

// let extraInfo = {
//     game: "Minecraft",
//     rank: "Diamond",
//     coins: 1200
// }

// // შეასრულეთ შემდეგი მოქმედებები:
// // 1. Destructuring-ის გამოყენებით გამოიტანეთ username და level.
// // 2. Rest-ის გამოყენებით შეინახეთ player ობიექტის დარჩენილი property-ები otherPlayerInfo ობიექტში.
// // 3. Spread-ის გამოყენებით გააერთიანეთ player და extraInfo ობიექტები ახალ ობიექტში fullPlayer.
// // 4. ახალი ობიექტის შექმნისას შეცვალეთ level მნიშვნელობა 30-ით.
// // 5. დაამატეთ ახალი property isOnline, მნიშვნელობით true.
// // 6. Destructuring-ის გამოყენებით გამოიტანეთ game, rank და coins ახალი ობიექტიდან.
// // 7. Rest-ის გამოყენებით შეინახეთ fullPlayer-ის ყველა დარჩენილი property remainingInfo ობიექტში.
// // 8. გამოიტანეთ ყველა მიღებული შედეგი.

// let { username, level, ...otherPlayerInfo } = player;

// let fullPlayer = {
//     ...player,
//     ...extraInfo,
//     level: 30,
//     isOnline: true
// };

// let { game, rank, coins, ...remainingInfo } = fullPlayer;

// // 4)
// let customer = {
//     firstName: "Goga",
//     lastName: "Chalauri",
//     age: 20,
//     city: "Tbilisi",
//     balance: 3000,
//     "favorite category": "Electronics"
// }

// შეასრულეთ შემდეგი მოქმედებები:
// 1. Object Destructuring-ის გამოყენებით გამოიტანეთ მომხმარებლის სახელი, გვარი და ბალანსი.
// 2. "favorite category" შეინახეთ ცვლადში სახელად category.
// 3. Object Rest-ის გამოყენებით შეინახეთ მომხმარებლის დარჩენილი property-ები customerInfo ობიექტში.
// 4. Array Destructuring-ის გამოყენებით გამოიტანეთ products მასივის პირველი ორი ელემენტი.
// 5. Array Rest-ის გამოყენებით შეინახეთ დარჩენილი ელემენტები remainingProducts მასივში.
// 6. Spread-ის გამოყენებით შექმენით ახალი მასივი allProducts, რომელშიც იქნება:
//    - "Tablet"
//    - 500
//    - ყველა ძველი პროდუქტი.
//    - "Smart Watch"
//    - 300
// 7. Spread-ის გამოყენებით შექმენით ახალი მასივი allDiscounts, რომელშიც გააერთიანებთ ძველ ფასდაკლებებს და დაამატებთ 25-ს.
// 8. Spread-ის გამოყენებით შექმენით ახალი ობიექტი newCustomer, რომელშიც გადაიტანთ ყველა ძველ მონაცემს.
// 9. ახალ ობიექტში შეცვალეთ balance მნიშვნელობა 5000-ით.
// 10. დაამატეთ ახალი property "membership type", მნიშვნელობით "Gold".
// 11. Destructuring-ისა და Rest-ის გამოყენებით გამოიტანეთ newCustomer-ის პირველი ორი property და დანარჩენი შეინახეთ otherCustomerInfo ობიექტში.
// 12. საბოლოოდ გამოიტანეთ ყველა შექმნილი მასივი და ობიექტი.

// let products = [
//     "Laptop",
//     1500,
//     "Phone",
//     1000,
//     "Headphones",
//     200
// ];

// let discounts = [
//     10,
//     20,
//     15
// ];

// let {
//     firstName,
//     lastName,
//     balance,
//     "favorite category": category,
//     ...customerInfo
// } = customer;

// let [product1, price1, ...remainingProducts] = products;

// let allProducts = [
//     "Tablet",
//     500,
//     ...products,
//     "Smart Watch",
//     300
// ];

// let allDiscounts = [
//     ...discounts,
//     25
// ];

// let newCustomer = {
//     ...customer,
//     balance: 5000,
//     "membership type": "Gold"
// };

// let {
//     firstName: newFirstName,
//     lastName: newLastName,
//     ...otherCustomerInfo
// } = newCustomer;

// 5)
let guest = {
  firstName: "Nika",
  lastName: "Beridze",
  age: 24,
  city: "Kutaisi",
  "room number": 305,
  "payment method": "Card",
  balance: 1200,
};

let hotel = {
  name: "Grand Palace",
  location: "Batumi",
  stars: 5,
  rooms: 120,
  "has swimming pool": true,
};

let services = ["Breakfast", 50, "Spa", 100, "Airport Transfer", 80];

let extraServices = ["Gym", 30, "Dinner", 70];

// შეასრულეთ შემდეგი მოქმედებები:
// 1. Object Destructuring-ის გამოყენებით guest ობიექტიდან გამოიტანეთ სახელი, გვარი და ასაკი.
// 2. "room number" შეინახეთ ცვლადში სახელად room.
// 3. Rest-ის გამოყენებით შეინახეთ guest ობიექტის ყველა დარჩენილი property otherGuestInfo ობიექტში.
// 4. Object Destructuring-ის გამოყენებით hotel ობიექტიდან გამოიტანეთ სასტუმროს სახელი და ადგილმდებარეობა.
// 5. Spread-ის გამოყენებით შექმენით ახალი ობიექტი updatedHotel, რომელშიც გადაიტანთ ყველა ძველ მონაცემს.
// 6. ახალ ობიექტში შეცვალეთ location მნიშვნელობა "Tbilisi"-თი.
// 7. დაამატეთ ახალი property "free parking", რომლის მნიშვნელობა იქნება true.
// 8. Array Destructuring-ის გამოყენებით services მასივიდან გამოიტანეთ პირველი ორი ელემენტი ცალკე ცვლადებში.
// 9. Rest-ის გამოყენებით შეინახეთ დარჩენილი ელემენტები remainingServices მასივში.
// 10. Spread-ის გამოყენებით გააერთიანეთ services და extraServices მასივები ახალ მასივში allServices.
// 11. ახალ მასივში დასაწყისში დაამატეთ "Swimming Pool" და 40, ხოლო ბოლოში "Room Cleaning" და 20.
// 12. Spread-ის გამოყენებით შექმენით ახალი ობიექტი updatedGuest, რომელშიც გადაიტანთ guest ობიექტის ყველა მონაცემს.
// 13. შეცვალეთ balance მნიშვნელობა 2000-ით.
// 14. დაამატეთ ახალი property "booking status", რომლის მნიშვნელობა იქნება "Confirmed".
// 15. Object Destructuring-ისა და Rest-ის გამოყენებით updatedGuest ობიექტიდან გამოიტანეთ firstName, lastName და balance, ხოლო დარჩენილი property-ები შეინახეთ finalGuestInfo ობიექტში.
// 16. საბოლოოდ გამოიტანეთ ყველა შექმნილი ცვლადი, მასივი და ობიექტი.
let {
  firstName,
  lastName,
  age,
  "room number": room,
  ...otherGuestInfo
} = guest;

let { name, location } = hotel;

let updatedHotel = {
  ...hotel,
  location: "Tbilisi",
  "free parking": true,
};

let [service1, price1, ...remainingServices] = services;

let allServices = [
  "Swimming Pool",
  40,
  ...services,
  ...extraServices,
  "Room Cleaning",
  20
];

let updatedGuest = {
  ...guest,
  balance: 2000,
  "booking status": "Confirmed",
};

let {
  firstName: newFirstName,
  lastName: newLastName,
  balance,
  ...finalGuestInfo
} = updatedGuest;
