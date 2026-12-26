// 1)შექმენით სია სადაც მოათავსებთ რიცხვებს, შენი დავალებაა რომ გაფილრო ეს სია და მიიღო ამ სიიდან ისეთი სია სადაც მხოლოდ იქნებან ისეთი რიცხვები რომლებიც არიან ლუწი და 50 ზე მეტი ერთად
let sias_usg = [25, 40, 15, 80, 120, 55];
let sias_usg_2 = sias_usg.filter(item=>{
    return item % 2 === 0 && item > 50
})

console.log(sias_usg_2)
// 2)შექმენი სია სადაც მპათავსებთ სტრინგებს,შენი დავალებაა რომ გაფილტრო ეს სია და ამ სიიდან მიიღო ახალი სია სადაც იქნება ისეთი ელემენტები რომლებიც იწყებიან ასო გ ზე და ასევე მათი სიგრძე მეტია 4 ზე
let sias_usg_3 = ["mero" , "giorgi" , "mindia" , "mamuka"]
let sias_usg_4 = sias_usg_3.filter(item=>{
    return item.length > 4 && item.startsWith("g")
})
console.log(sias_usg_4)

// 3)შექმენით სია სადაც იქნება სახელები , შენი დავალებაა findIndex() ის გამოყენებით იპოვო იმ ელემენტის ინდექსი რომელიც იწყება ასო გ ზე და გამოიტანო კონსოლში მისი ისდექსი
let sias_usg_5 = sias_usg_3.findIndex(item =>{
    if(item.startsWith("g")){
        return item
    }
})
console.log(sias_usg_5)

let scores = [45, 78, 32, 90, 56, 88, 41, 73, 95, 27, 64];

// შეასრულე შემდეგი:

// 1. .forEach()
// ყველა ქულა გამოიტანე კონსოლში ასეთი ფორმატით:

// Score: 45
// Score: 78
// Score: 32
// ...
scores.forEach((item)=>{
    console.log("Score: " + item.toString())
})
// 2. .filter()
// შექმენი ახალი მასივი, რომელშიც მოხვდება მხოლოდ 60-ზე მეტი ან ტოლი ქულები.

// [78, 90, 88, 73, 95, 64]
let kk = scores.filter(item=>{
    return item >= 60
})

console.log(kk)
// 3. .map()
// ამ გაფილტრული ქულებიდან შექმენი ახალი მასივი, სადაც თითოეულ ქულას დაემატება 5 ქულა.

// მაგალითად:

// [83, 95, 93, 78, 100, 69]
let prices = [25, 40, 15, 80, 120, 55];

let a = kk.map((a)=>{
    a += 5
})
// 4. .findIndex()
// მოცემულია:

let searchScore = 88;


let siassss = scores.findIndex(item =>{
    if(item === 88){
        return item
    }

    
})
console.log(sias_usg_5)
// იპოვე 88-ის ინდექსი თავდაპირველ scores მასივში.

// =============დამატებითი პირობა

// თუ searchScore მასივში არ არსებობს, გამოიტანე:

// Score not found

// თუ არსებობს:

// Score found at index: 5