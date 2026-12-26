let products = [
    { name: "Laptop", price: 2000 },
    { name: "Mouse", price: 80 },
    { name: "Phone", price: 1200 },
    { name: "Keyboard", price: 150 },
    { name: "Monitor", price: 700 }
];


// მოთხოვნები:
// 1. forEach()-ით გამოიტანე თითოეული პროდუქტის სახელი და ფასი.
// 2. filter()-ით მიიღე პროდუქტები, რომელთა ფასი 500-ზე მეტია.
// 3. map()-ით შექმენი ახალი მასივი, რომელიც მხოლოდ პროდუქტების სახელებს შეიცავს.
// 4. find()-ით იპოვე პირველი პროდუქტი, რომლის ფასიც 100-ზე ნაკლებია.
products.forEach(item => {
    console.log(`${item.name}:${item.price}$`)
})

let expensiveProducts = products.filter(item => item.price > 500)

let productNames = products.map(item => item.name)

let cheapProduct = products.find(item => item.price < 100)

let users = [
    { name: "Nika", age: 17 },
    { name: "Ana", age: 22 },
    { name: "Gio", age: 15 },
    { name: "Mariam", age: 30 },
    { name: "Luka", age: 19 }
];


// მოთხოვნები:
// 1. filter()-ით მიიღე 18 წლის ან უფროსი მომხმარებლები.
// 2. map()-ით შექმენი ახალი მასივი, რომელშიც თითოეული მომხმარებლის ასაკი 1-ით იქნება გაზრდილი.
// 3. some()-ით შეამოწმე, არის თუ არა რომელიმე მომხმარებელი 30 წლის ან უფროსი.
// 4. every()-ით შეამოწმე, ყველა მომხმარებელი 14 წელზე უფროსია თუ არა.
let adults = users.filter(item => item.age >= 18)

let olderUsers = users.map(user => {
    return {user, age: user.age + 1 }
})

let Adult = users.some(user => user.age >= 30)

let Adult2 = users.every(user => user.age > 14)







let students = [
    { name: "Goga", score: 85 },
    { name: "Nika", score: 62 },
    { name: "Ana", score: 95 },
    { name: "Luka", score: 48 },
    { name: "Mariam", score: 76 }
];


// მოთხოვნები:
// 1. filter()-ით მიიღე მოსწავლეები, რომელთა ქულაც 70 ან მეტია.
// 2. find()-ით იპოვე პირველი მოსწავლე, რომელსაც 90 ან მეტი ქულა აქვს.
// 3. map()-ით შექმენი მასივი, სადაც თითოეული ელემენტი იქნება ამ ფორმატის სტრიქონი: "Goga - 85 points".
// 4. reduce()-ით გამოთვალე ყველა ქულის ჯამი.
// საშუალო სირთულის დავალებები

let highScorers = students.filter(student => student.score >= 70)

let topStudent = students.find(student => student.score >= 90);

let studentStrings = students.map(student => `${student.name} - ${student.score} points`)

let totalScore = students.reduce((sum, studentomadento) => sum + studentomadento.score, 0)

let products3 = [
    { name: "Laptop", price: 2500, stock: 3 },
    { name: "Phone", price: 1000, stock: 8 },
    { name: "Mouse", price: 50, stock: 20 },
    { name: "Monitor", price: 800, stock: 0 },
    { name: "Tablet", price: 600, stock: 5 }
];


// // მოთხოვნები:
// // 1. filter()-ით მიიღე პროდუქტები, რომლებიც მარაგშია.
// // 2. map()-ით შექმენი ახალი მასივი, სადაც თითოეული ელემენტი პროდუქტის სრული ღირებულება იქნება (price * stock).
// // 3. reduce()-ით გამოთვალე ყველა პროდუქტის მარაგის საერთო ღირებულება.
// // 4. find()-ით იპოვე პირველი პროდუქტი, რომლის მარაგიც 10-ზე მეტია.
// // 5. some()-ით შეამოწმე, არის თუ არა პროდუქტი, რომლის მარაგიც 0-ის ტოლია.


let inStockProducts = products3.filter(product => product.stock > 0)

let stockValues = products3.map(product => product.price * product.stock)

let totalStockValue = products3.reduce((sum, product) => sum + (product.price * product.stock), 0)

let highStockProduct = products3.find(product => product.stock > 10)

let hasOutOfStock = products3.some(product => product.stock === 0)

let employees = [
    { name: "Nika", salary: 1800, department: "IT" },
    { name: "Ana", salary: 2500, department: "HR" },
    { name: "Gio", salary: 3200, department: "IT" },
    { name: "Mariam", salary: 2100, department: "Design" },
    { name: "Luka", salary: 2800, department: "IT" }
];


// მოთხოვნები:
// 1. filter()-ით მიიღე IT განყოფილების თანამშრომლები.
// 2. reduce()-ით გამოთვალე ყველა თანამშრომლის ხელფასების ჯამი.
// 3. map()-ით შექმენი ახალი მასივი, რომელშიც თითოეული თანამშრომლის ხელფასი 200 ლარით მეტი იქნება. თავდაპირველი ობიექტები არ შეცვალო.
// 4. find()-ით იპოვე პირველი თანამშრომელი, რომლის ხელფასიც 3000-ზე მეტია.
let itEmployees = employees.filter(emp => emp.department === "IT")

let totalSalaries = employees.reduce((sum, emp) => sum + emp.salary, 0)

let raisedSalaries = employees.map(emp => {
    return {...emp, salary: emp.salary + 200 }
});

let highEarner = employees.find(emp => emp.salary > 3000)
// // 7)let cart = [
//     { name: "Laptop", price: 2000, quantity: 1 },
//     { name: "Mouse", price: 50, quantity: 3 },
//     { name: "Phone", price: 900, quantity: 2 },
//     { name: "Keyboard", price: 150, quantity: 4 }
// ]

// მოთხოვნები:
// 1. map()-ით შექმენი ახალი მასივი, რომელშიც თითოეული ელემენტი შეიცავს პროდუქტის სახელსა და მის სრულ ღირებულებას.
// 2. reduce()-ით გამოთვალე კალათის საერთო ღირებულება.
// 3. filter()-ით მიიღე პროდუქტები, რომელთა სრული ღირებულება 300 ლარზე მეტია.
// 4. some()-ით შეამოწმე, არის თუ არა პროდუქტი, რომლის რაოდენობაც 3-ზე მეტია.
// 5. every()-ით შეამოწმე, ყველა პროდუქტის რაოდენობა 0-ზე მეტია თუ არა.

let cart = [
    { name: "Laptop", price: 2000, quantity: 1 },
    { name: "Mouse", price: 50, quantity: 3 },
    { name: "Phone", price: 900, quantity: 2 },
    { name: "Keyboard", price: 150, quantity: 4 }
]



let productTotals = cart.map(item => ({ name: item.name, total: item.price * item.quantity }));
let cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
let expensiveCartItems = cart.filter(item => (item.price * item.quantity) > 300)
let hasLargeQuantity = cart.some(item => item.quantity > 3)
let allInStock = cart.every(item => item.quantity > 0)
