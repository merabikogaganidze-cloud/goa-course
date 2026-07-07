// 1)შექმენი სია:
let fruits = ["Apple", "Banana", "Orange", "Kiwi", "Mango"];
console.log(fruits[0])
console.log(fruits[4])
console.log(fruits[2])
// დაბეჭდე:

// პირველი ელემენტი
// ბოლო ელემენტი
// მესამე ელემენტი

// 2)მოცემულია:
let numbers = [12, 45, 67, 89, 23];

console.log(numbers[1])
console.log(numbers[3])
// დაბეჭდე მეორე და მეოთხე ელემენტები.

// 3)მოცემულია:
let colors = ["Red", "Blue", "Green"];
colors[1] = "Yellow"
colors[2] = "Black"
// შეცვალე:
console.log(colors)
// "Blue" → "Yellow"
// "Green" → "Black"

// შემდეგ დაბეჭდე მთელი სია.

// 4)მოცემულია:
let ages = [12, 15, 18, 21];
ages[0] = 10
ages[3] = 30
// პირველი ელემენტი შეცვალე 10-ით, ბოლო კი 30-ით.

// 5)მოცემულია:
let cities = ["Tbilisi", "Batumi", "Kutaisi", "Rustavi"];
console.log(cities[2])
cities[2] = "Zugdidi"
console.log(cities)
// დაბეჭდე მესამე ქალაქი.
// შემდეგ შეცვალე "Kutaisi" → "Zugdidi".
// დაბეჭდე განახლებული სია.

// 6)მოცემულია:
let animals = ["Cat", "Dog", "Lion", "Tiger"];
console.log(animals[3])
animals[0] = "Elephant"
console.log(animals)
// დაბეჭდე ბოლო ელემენტი.
// შეცვალე პირველი "Elephant"-ით.
// დაბეჭდე მთელი სია.

// 7)შექმენი 5 სახელის სია.
// დაბეჭდე მეორე სახელი.
// შეცვალე ბოლო სახელი "Nika"-ით.
// დაბეჭდე შედეგი.
let numbers = [12, 45, 67, 89, 23];

console.log(numbers[1])
numbers[4] = "Nika"
console.log(numbers)
// 8)მოცემულია:
let scores = [50, 60, 70, 80, 90];
console.log(scores[0])
console.log(scores[4])
scores[1] = 100
scores[3] = 75
console.log(scores)
// დაბეჭდე პირველი და ბოლო ქულა.
// მეორე ქულა შეცვალე 100-ით.
// მეოთხე ქულა შეცვალე 75-ით.
// დაბეჭდე განახლებული სია.

// 9)მოცემულია:
let nums = [3, 6, 9, 12, 15];
// გააორმაგე პირველი ელემენტი.
// მესამე ელემენტს დაუმატე 5.
// ბოლო ელემენტი შეცვალე 0-ით.
// დაბეჭდე შედეგი.
nums[0] = nums[0] * 2
nums[2] = nums[2] + 5
nums[4] = 0
console.log(nums)
// 10)შექმენი ფუნქცია printFirst(arr), რომელიც მიიღებს სიას და დაბეჭდავს პირველ ელემენტს.
const printFirst = (arr = [50, 60, 70, 80, 90]) => {
    return arr[0]
}
// მაგალითი:

// printFirst(["Apple", "Banana", "Orange"]);

// 11)შექმენი ფუნქცია printLast(arr), რომელიც დაბეჭდავს სიის ბოლო ელემენტს.
const printLast = (arr = [50, 60, 70, 80, 90]) => {
    return arr[arr.length -1]
}
// 12)შექმენი ფუნქცია printSecond(arr), რომელიც დაბეჭდავს მეორე ელემენტს.
const printSecond = (arr = [50, 60, 70, 80, 90]) => {
    return arr[1]
}
// 13)შექმენი ფუნქცია changeFirst(arr), რომელიც პირველ ელემენტს შეცვლის "Hello"-ით და დაბეჭდავს სიას.
const changeFirst = (arr) = (arr = [50, 60, 70, 80, 90]) => {
    arr[0]=43
    return arr[0]
}
// 14)შექმენი ფუნქცია changeLast(arr), რომელიც ბოლო ელემენტს შეცვლის "Goodbye"-ით.
const changeLast = (arr) = (arr = [50, 60, 70, 80, 90]) => {
    arr[arr.length -1]=74
    return arr[4]
}
// 15)შექმენი ფუნქცია რომელსაც გადაეცემა სია და დაბეჭდავს სიის სიგრძეს
const changeNothing = (arr) = (arr = [50, 60, 70, 80, 90]) => {

    return arr.length
}