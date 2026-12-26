// 1)შექმენი ფუნქცია greet, რომელიც ბეჭდავს "Hello!".

// შექმენი ფუნქცია process, რომელსაც პარამეტრად გადაეცემა ფუნქცია და შიგნით გამოიძახებს მას.
let greet =()=>{
    return "hello"
}

let process =(grt)=>{
    grt()
}

process(greet)
// 2)შექმენი:

// sayHello()
// sayBye()
let sayBye =()=>{
    console.log("bye")
}

let sayHello =()=>{
    console.log("hello")
}

process(sayBye)
process(sayHello)
// process ფუნქციას(პირველ დავალებაში შექმნილი) გადაეცი ერთ-ერთი მათგანი და გამოატანინე შესაბამისი ტექსტი.

// მაგალითად:

// process(sayHello);

// 3)შექმენი ფუნქცია showNumber, რომელსაც პარამეტრად გადაეცემა რიცხვი და ბეჭდავს მას.

// შექმენი processNumber, რომელსაც გადაეცემა:

// რიცხვი
// callback ფუნქცია

// და შიგნით callback-ს გადასცეს ეს რიცხვი.

// მაგალითად:

// processNumber(10, showNumber);
let showNumber =(num)=>{
    console.log(num)
}

let processNumber =(p,num)=>{
    p(num)
}

processNumber(showNumber,365)
// 4)საშუალო — Callback + მონაცემის გადაცემა

// 4. ორი მოქმედება რიცხვზე

// შექმენი ორი ფუნქცია:

// double(number)
// square(number)

// პირველმა რიცხვი გააორმაგოს, მეორემ კვადრატში აიყვანოს.

// შექმენი:

// calculate(number, callback)

// რომელიც მიღებულ რიცხვზე შეასრულებს callback-ს.

// მაგალითად:

// calculate(5, double);
// calculate(5, square);
let double =(num)=>{
    console.log(num *2)
}

let square =(num)=>{
    console.log(num * num)
}

let calculate =(k,func)=>{
    func(k)
}

calculate(432,square)
// 5)შექმენი ორი ფუნქცია:

// toUpper(text)
// toLower(text)

// ერთი ტექსტს გადაიყვანს დიდ ასოებში, მეორე — პატარა ასოებში.

// შემდეგ შექმენი:

// processText(text, callback)

// და გამოიყენე ორივე callback-თან.

let toUpper =(num)=>{
    console.log(num.toLowerCase())
}

let toLower =(num)=>{
    console.log(num.toUpperCase())
}

let processText =(k,func)=>{
    func(k)
}

processText("mero",toUpper)
// 6)შექმენი:

// formal(name)
// friendly(name)

// formal უნდა აბრუნებდეს:

// Good evening, Goga

// friendly:

// Hey Goga!

// შემდეგ შექმენი:

// greetUser(name, callback)

// რომელიც callback-ის საშუალებით განსაზღვრავს, როგორ მივესალმოთ მომხმარებელს.
let formal =(num)=>{
    console.log("Good evening, " + num)
}

let friendly =(num)=>{
    console.log("hey" + num)
}

let greetUser =(k,func)=>{
    func(k)
}

processText("goga",friendly)
// 7)შექმენი:

// isEven(number)
// isPositive(number)

// ორივე ფუნქციამ უნდა დააბრუნოს true ან false.

// შემდეგ შექმენი:

// checkNumber(number, callback)

// რომელიც callback-ის შედეგს დაბეჭდავს.

// მაგალითად:

// checkNumber(8, isEven);
// checkNumber(8, isPositive);

let isEven =(num)=>{
    return num % 2 == 0
}

let isPositive =(num)=>{
    return num > 0
}

let checkNumber =(k,func)=>{
    func(k)
}

console.log(processText(657,isEven))