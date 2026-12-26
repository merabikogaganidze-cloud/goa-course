// // 1)შექმენი ფუნქცია studentGrades(), რომელსაც პირველ არგუმენტად გადაეცემა მოსწავლის სახელი, ხოლო დანარჩენი არგუმენტები Rest ოპერატორით შეინახე grades სიაში.

// // მოთხოვნები:
// // 1. დაბეჭდე მოსწავლის სახელი.
// // 2. დაბეჭდე ყველა მიღებული ქულა.
// // 3. გამოთვალე ქულების ჯამი.
// // 4. გამოთვალე ქულების რაოდენობა.
// // 5. ფუნქცია გამოიძახე მინიმუმ 3 სხვადასხვა მოსწავლისთვის.
// let sum 
// function studentGrades(student,...rest){
//     sum = 0
//     console.log(student)
//     console.log(rest)
//     for(let i of rest){
//         sum += i
//     }
//     console.log(sum)
// }

// studentGrades("kako",10,5,5,7,9,10)
// studentGrades("mero",10,10,9,10,10,10)
// studentGrades("jumbera",2,2,2,2,2,2)
// 2)შექმენი ფუნქცია calculateCart(), რომელსაც პირველ არგუმენტად გადაეცემა მომხმარებლის სახელი, ხოლო დანარჩენი არგუმენტები იქნება შეძენილი პროდუქტების ფასები.

// მოთხოვნები:
// 1. Rest ოპერატორით შეინახე ყველა ფასი.
// 2. დაბეჭდე მომხმარებლის სახელი.
// 3. გამოთვალე ყველა პროდუქტის ჯამური ღირებულება.
// 4. დაბეჭდე ყველაზე ძვირადღირებული პროდუქტის ფასი.(გამოიყენეთ spread და Math.max())
// 5. ფუნქცია გამოიძახე სხვადასხვა რაოდენობის პროდუქტებით.
// let sum
// function studentGrades(name,...rest){
//     sum = 0
//     console.log(name)
//     console.log(rest)
//     for(let i of rest){
//         sum += i
//     }
//     console.log(sum)
//     return Math.max(...rest)
// }

// studentGrades("kako",10,15,50,1,7,80)
// studentGrades("mero",10,100,0.50,89,20,16)
// studentGrades("jumbera",2000,7090,1286,1,200,9000)
// 3)შექმენი ფუნქცია createTeam(), რომელსაც პირველ არგუმენტად გადაეცემა გუნდის სახელი, ხოლო დანარჩენი არგუმენტები იქნება მოთამაშეების სახელები.

// მოთხოვნები:
// 1. Rest ოპერატორით შეინახე ყველა მოთამაშე.
// 2. დაბეჭდე გუნდის სახელი.
// 3. for ციკლით დაბეჭდე ყველა მოთამაშე.
// 4. დაითვალე მოთამაშეების რაოდენობა.
// 5. ფუნქციას გადაეცი მინიმუმ 5 მოთამაშე.
// let sum
// function createTeam(group,...rest){
//     sum = 0
//     console.log(group)
//     console.log(rest)
//     for(let i of rest){
//         console.log(i)
//     }
// }

// studentGrades("dedikos siyvarulebi","kako","mako","nako","bako","gako","lasha")
// studentGrades("usaxeloebi","mero","andria","liliana","elene","giorgi")
// studentGrades("jumbera","jumbera","jumbera")
// 4)
// let trip = [
//   "Goga",
//   "Paris",
//   "Monday",
//   "Tuesday",
//   "Wednesday",
//   "Thursday",
//   "Friday"
// ];
// let [name,destination,...rest] = trip
// for(let i of rest){
//     console.log(i)
// }

// console.log(trip.length)
// მოთხოვნები:
// 1. დესტრუქციის გამოყენებით შეინახე მოგზაურის სახელი და დანიშნულების ადგილი.
// 2. დანარჩენი დღეები Rest ოპერატორით შეინახე days სიაში.
// 3. დაბეჭდე მოგზაურის ინფორმაცია.
// 4. for ციკლით დაბეჭდე მოგზაურობის ყველა დღე.
// 5. დაბეჭდე რამდენდღიანია მოგზაურობა.

// let computer = [
//   "Asus",
//   "Intel i7",
//   "16GB RAM",
//   "RTX 4060",
//   "1TB SSD",
//   "750W Power Supply",
//   "Liquid Cooling"
// ];

// let [brand] = computer
// let [,procceser] = computer
// let [,,...rest] = computer
// for(let i of rest){
//     console.log(i)
// }
// let newComputer = [brand,proccesor,...rest]
// // მოთხოვნები:
// // 1. პირველი ორი ელემენტი ცალკე ცვლადებში შეინახე დესტრუქციით.
// // 2. დანარჩენი ელემენტები Rest ოპერატორით შეინახე parts სიაში.
// // 3. დაბეჭდე კომპიუტერის ბრენდი და პროცესორი.
// // 4. for ციკლით დაბეჭდე ყველა დარჩენილი ნაწილი.
// // 5. შექმენი ახალი სია newComputer, სადაც Spread ოპერატორით გააერთიანებ პირველ ორ ელემენტსა და parts სიას.
// ___________________________________________________________________________________________________________

// let menu = [
//   "Restaurant A",
//   "Tbilisi",
//   "Pizza",
//   "Burger",
//   "Pasta",
//   "Salad",
//   "Sushi",
//   "Fries"
// ];

// let [name,City] = menu
// let [,,firstFood] = menu
// let [,,...rest] = menu
// console.log(name,City);
// console.log(firstFood);
// console.log(rest);

// let allFoods = [firstFood, ...rest];

// console.log(allFoods);

// მოთხოვნები:
// 1. დესტრუქციით შეინახე რესტორნის სახელი და ქალაქი.
// 2. პირველი კერძი ცალკე ცვლადში შეინახე.
// 3. დარჩენილი კერძები Rest ოპერატორით შეინახე otherFoods სიაში.
// 4. დაბეჭდე რესტორნის ინფორმაცია.
// 5. დაბეჭდე ყველა კერძი.
// 6. Spread ოპერატორით შექმენი ახალი სია, სადაც ყველა კერძი იქნება გაერთიანებული.

// let car = {
//   brand: "BMW",
//   model: "M4",
//   year: 2023,
//   color: "Black",
//   engine: "3.0 Turbo",
//   horsepower: 510,
//   transmission: "Automatic"
// };

// let {brand} = car 
// let {model} = car 
// let {...rest} = car
// console.log(brand, model);

// console.log(Object.keys(rest));

// console.log(Object.values(rest));
// მოთხოვნები:
// 1. დესტრუქციით ცალკე ცვლადებში შეინახე brand და model.
// 2. დანარჩენი თვისებები Rest ოპერატორით შეინახე otherInfo ობიექტში.
// 3. დაბეჭდე მანქანის ბრენდი და მოდელი.
// 4. Object.keys()-ით გამოიტანე დარჩენილი თვისებების სახელები.
// 5. Object.values()-ით გამოიტანე დარჩენილი თვისებების მნიშვნელობები.

let student = {
  firstName: "Nika",
  lastName: "Beridze",
  age: 17,
  city: "Batumi",
  school: "Public School 5",
  grade: 11,
  favoriteSubject: "Programming",
  hobby: "Football"
};



// მოთხოვნები:
// 1. დესტრუქციით ცალკე ცვლადებში შეინახე სახელი და გვარი.
// 2. დანარჩენი თვისებები Rest ოპერატორით შეინახე studentInfo ობიექტში.
// 3. დაბეჭდე მოსწავლის სრული სახელი.
// 4. Object.keys()-ით გამოიტანე დარჩენილი თვისებების სახელები.
// 5. შექმენი ახალი ობიექტი updatedStudent, სადაც Spread ოპერატორით გააერთიანებ საწყის მონაცემებს და დაამატებ ახალ თვისებას email.

// 9)let game = {
//   title: "Minecraft",
//   developer: "Mojang",
//   genre: "Sandbox",
//   price: 30,
//   platform: "PC",
//   releaseYear: 2011,
//   rating: 9,
//   multiplayer: true
// };


// მოთხოვნები:
// 1. დესტრუქციით ცალკე ცვლადებში შეინახე title, developer და price.
// 2. დანარჩენი თვისებები Rest ოპერატორით შეინახე gameDetails ობიექტში.
// 3. დაბეჭდე თამაშის სახელი, შემქმნელი და ფასი.
// 4. Object.keys() და Object.values() გამოიყენე gameDetails ობიექტზე.
// 5. Spread ოპერატორით შექმენი ახალი ობიექტი newGame, რომელშიც თამაშის ფასი იქნება 20, ხოლო დანარჩენი ინფორმაცია უცვლელი დარჩება.