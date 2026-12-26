// 1. ფასების გაზრდა

// მოცემულია:

let prices = [25, 40, 15, 80, 120, 55];

let a = prices.map((a)=>{
    if(a < 50){
        return a + 10
    }

    else if(a >= 50){
        return a + 20
    }
})
// map()-ის გამოყენებით შექმენი ახალი მასივი, სადაც:

// 50-ზე ნაკლები ფასი გაიზრდება 10-ით
// 50 ან მეტი ფასი გაიზრდება 20-ით

// კონსოლში გამოიტანე ახალი სია

// 2.
// let scores = [45, 72, 91, 38, 64, 100, 55];

// map()-ით შექმენი ახალი მასივი, სადაც:

// 90–100 → "A"
// 80–89 → "B"
// 70–79 → "C"
// 60–69 → "D"
// 60-ზე ნაკლები → "F"
let scores = [45, 72, 91, 38, 64, 100, 55];

let b = prices.map((b)=>{
    if(b >= 90){
        return "A"
    }

    else if(b > 80 < 89){
        return "B"
    }

    else if(b > 70 < 79){
        return "C"
    }

    else if(b > 60 < 69){
        return "D"
    }

    else if(b < 60){
        return "F"
    }
})
// 3. 
let numbers = [4, 7, 10, 13, 20, 25];

// map()-ის გამოყენებით შექმენი ახალი მასივი:

// თუ რიცხვი ლუწია → მისი კვადრატი
// თუ კენტია → მისი კუბი

let c = numbers.map((c)=>{
    if(c % 2 === 0){
        return c * c
    }

    else if(c % 2 === 0){
        return c * c * c
    }
})

// 4. 
let names = ["goga", "nika", "luka", "ana", "gio"];
let d = prices.map((d)=>{
    return d.toUpperCase()
})
// map()-ით შექმენი ახალი მასივი, სადაც თითოეული სახელი იქნება დიდი ასოებით:

// 5)

// map()-ის გამოყენებით:

// 80 ან მეტი → +10 ქულა
// 60–79 → +5 ქულა
// 60-ზე ნაკლები → +2 ქულა

// შექმენი ახალი მასივი.


let e = prices.map((e)=>{
    if(e >= 80){
        return e + 10
    }

    else if(e > 60 < 79){
        return e + 5
    }

    else if(e < 60){
        return e + 2
    }

})
// 6.
// let numbers = [12, 5, 18, 7, 22, 31, 40, 9];

// forEach()-ის გამოყენებით კონსოლში დაბეჭდე მხოლოდ ის რიცხვები, რომლებიც:

// 10-ზე მეტია
// და ლუწია.
let sia = ["mero" , "gio" , "mindia" , "mamuka"]

sia.forEach((item)=>{
   if(item > 10 && item % 2 === 0){
        console.log(item)
   }
})
// 7)ჯამისა და რაოდენობის დათვლა



// forEach()-ის გამოყენებით იპოვე:

// ყველა რიცხვის ჯამი
// რამდენი რიცხვია 20-ზე მეტი
// რამდენი რიცხვია ლუწი

// შედეგები ცალკე ცვლადებში შეინახე.
let sum = 0
let raod1 = 0
let raod2 = 0
numbers.forEach((item)=>{
   if(item > 20){
        raod1+=1
   }

   if(item % 2 === 0){
        raod2+=1
   }

   sum += item
})
// 8)let numbers = [10, 25, 30, 45, 50];

// forEach()-ის გამოყენებით თითოეულ რიცხვს დაუმატე 5 და მიღებული მნიშვნელობა დაბეჭდე.
numbers.forEach((item)=>{
    console.log(item + 5)
})
// 9)let scores = [45, 78, 92, 51, 66, 35, 88];

// forEach()-ის გამოყენებით თითოეული ქულისთვის დაბეჭდე:

// 45 → Failed
// 78 → Passed
// 92 → Excellent

// წესი:

// 50-ზე ნაკლები → "Failed"
// 50–79 → "Passed"
// 80–100 → "Excellent"
scores.forEach((item)=>{
    if(item >= 80){
       console.log("Excellent")
    }

    else if(item > 50 < 79){
        console.log("Passed")
    }

    else if(e < 50){
        console.log("Failed")
    }
})
// 10)let numbers = [3, 6, 9, 12, 15, 18];

// შექმენი ახალი მასივი, სადაც თითოეული რიცხვი გამრავლებული იქნება 3-ზე.

// შემდეგ მიღებული მასივი დაბეჭდე.~
let sia2 = []
numbers.forEach((item)=>{
    sia2.push(item * 3)
    console.log(sia2)
})
// 11)
let students = ["Goga", "Nika", "Luka", "Ana"];

// დავალება:

// კონსოლში გამოიტანე:

// Student 1: Goga
// Student 2: Nika
// Student 3: Luka
// Student 4: Ana
students.forEach((item,index)=>{
    console.log("Student " + index.toString() + ": " + item)
})

// 12)let numbers = [12, 5, 20, 7, 30, 11, 40, 8];

// პირველ ეტაპზე map()-ის გამოყენებით შექმენი ახალი მასივი, სადაც:

// ლუწი რიცხვები გამრავლდება 2-ზე
// კენტი რიცხვები გამრავლდება 3-ზე

// შემდეგ forEach()-ის გამოყენებით დაბეჭდე მხოლოდ მიღებული ახალი მასივის ის ელემენტები, რომლებიც 30-ზე მეტია.

let func = numbers.map((c)=>{
    if(c % 2 === 0){
        return c * 2
    }

    else if(c % 2 != 0){
        return c * 3
    }
})

func.forEach((item)=>{
    if(item > 30){
        console.log(item)
    }
})
// 13)
// map()-ით შექმენი ახალი მასივი, სადაც თითოეულ ფასს დაემატება 60 ით გადასახადი.
// forEach()-ით დაბეჭდე თითოეული საბოლოო ფასი.
// forEach()-ის გამოყენებით ცალკე დაითვალე საბოლოო ფასების ჯამი.

let func2 = prices.map((c)=>{
   return c + 60
})

func.forEach((item)=>{
    console.log(item)
})
let raod3 = 0
func.forEach((item)=>{
    raod3 += item
    console.log(raod3)
})
// 14)let numbers = [5, 12, 18, 7, 25, 30, 11, 40];

// შექმენი ახალი მასივი map()-ის გამოყენებით, სადაც:

// 10-ზე ნაკლები → რიცხვი * 5
// 10–20 → რიცხვი * 3
// 20-ზე მეტი → რიცხვი * 2

// შემდეგ forEach()-ით:

// დაბეჭდე თითოეული შედეგი
// დაითვალე რამდენი მიღებული რიცხვია 50-ზე მეტი
// დაითვალე მიღებული რიცხვების ჯამი
let func3 = numbers.map((c)=>{
    if(c < 10){
        return c * 5
    }

    else if(c > 10 <20){
        return c * 3
    }

    else if(c > 20){
        return c * 2
    }
})
let raod4 = 0


func3.forEach((item)=>{
    if(item > 50){
        raod4 += 1
    }
    console.log(item)
})
console.log(raod4)