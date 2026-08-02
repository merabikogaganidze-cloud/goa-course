// 1)გაქვს

// for ციკლით შექმენი ახალი მასივი, სადაც მხოლოდ 10-ზე დიდი რიცხვები იქნება.
const numbers = [2,5,8,10,13,20]
let newNumbers = []
for(let i = 0;i<numbers.length;i++){
    if(numbers[i] > 10){
        newNumbers.push(numbers[i])
    }
}
console.log(newNumbers)
// 2)შექმენი 10 რიცხვისგან შემდგარი მასივი.

// დაბეჭდე მხოლოდ ის ელემენტები, რომლებიც კენტია.
const numbers2 = [2,5,8,10,13,20,96,0,45,87]
let newNumbers2 = []
for(let i = 0;i<numbers2.length;i++){
    if(numbers2[i] % 2 != 0){
        newNumbers2.push(numbers2[i])
    }
}
console.log(newNumbers2)
// 3)შექმენით სახელების სია , ასევე შექმენით ცარიელი სია ,სახელების სიიდან ცარიელ სიაში გადაიტანეთ ისეთი ელემენტები რომებიც იწყება "g" ზე და ასევე მისი სიგრძე მეტია 5 ზე
const numbeers = ["giorg","jhone","turbocilosis","tin","bob","mcbober"]
let newNumbeers = []
for(let i = 0;i<numbeers.length;i++){
    if(numbeers[i].length === 5 || numbeers[i].startsWith("g")){
        newNumbeers.push(numbeers[i])
    }
}
console.log(newNumbeers)
// 4)შექმენით რიცხვების სია და ასევე ცარიელი სია,შენი დავალებაა რომ სიიდან ამოშალო ლუწი რიცხვები და დატოვომხოლოდ კენტი რიცხვები , გამოგადგებათ splice() მეთოდი
const numbirss = [2,5,8,10,13,20,96,0,45,87]

for(let i = 0;i<numbirss.length;i++){
    if(numbirss[i] % 2 === 0){
        numbirss.splice(i, 1)
        i--
    }
}
console.log(numbirss)

// 5)შექმენით სია სადაც ერთად იქნება როგორც ნამბერ ტიპის მოანცემებ ი ასევ სტრინგ ტიპის მონაცემებიც , შენი დავალებაა დაბეჭდო მხოლოდ სტრინგ ტიპის მოანცემები კონსოლში (გამოგადგებთ typeof მეთოდი)
const numbiirss = [2,5,8,10,13,20,96,0,45,87,"giorg","jhone","turbocilosis","tin","bob","mcbober"]

for(let i = 0;i<numbiirss.length;i++){
    if(typeof (numbiirss[i]) === "string"){
        console.log(numbiirss[i])
    }
}
console.log(numbiirss)
// 6)შექმენით სახელების სია ,ასევე ცარიელი სია , შენი დავალებაა სახელების სიიდან ცარიელ სიაში ჩაამატო ის ელემენტები რომელში მყოფი ყველა ასო არის დიდი

const numbirsss = ["giorg","JHONE","turbocilosis","TIN","BOB","mcbober"]
let nn = []
for(let i = 0;i<numbirsss.length;i++){
    if(numbirsss[i] === numbirsss[i].toUpperCase()){
        nn.push(numbirsss[i])
    }
}
console.log(nn)