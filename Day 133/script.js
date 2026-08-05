// 1)შექმენი რიცხვებით სავსე სია,შენი დავალებაა იპოვო მხოლოდ ლუწი რიცხვების ჯამი
const numbers = [2,5,8]
let sum = 0
for(let i = 0;i<numbers.length;i++){
    if(numbers[i] % 2 === 0){
        sum += numbers[i]
    }
}

console.log(sum)
// 2)შექმენი რიცხვებით სავსე სია,შენი დავალებაა იპოვო მხოლოდ კენტი რიცხვების ჯამი
const numbers2 = [2,5,8]
let sum2 = 0
for(let i = 0;i<numbers2.length;i++){
    if(numbers2[i] % 2 != 0){
        sum2 += numbers2[i]
    }
}

console.log(sum2)
// 3)შექმენი სია სახელებით,შენი დავალებაა იპოვო სიაში მყოფი ელემენტების სიგრძეების ჯამი
const numbers3 = ["mero","gio","mindia"]
let sum3 = 0
for(let i = 0;i<numbers3.length;i++){
    sum3 += numbers3[i].length
}

console.log(sum3)
// 4)შენი დავალებაა დაითვალო 1 დან 20 მდე და ყველა ლუწი რიცხვი ჩაამატო ახალ სიაში

// შემდეგ ამ სიასაც გადაუარე და გაიგე სიაში მყოფი ყველა რიცხვის ჯამი
let array = []
let sum4 = 0
for(let i = 1;i<20;i++){
    if(i % 2 === 0){
        array.push(i)
    }
}

for(let x = 0;x<array.length;x++){
    sum4 += array[x]
}

console.log(sum4)


// 6)შექმენი სტრინგების სია,ასევე შექმენი მეორე რიცხვების სია,, გააერთიანე ეს ორი
//  სია ერთმანეთში და ამ გაერთიანებული სიის ყველა ელემენტი გამოიტანე ცალ ცალკე
let array2 = ["btw","bythwy","by the way"]
let array3 = [1,2,3,34,5,5,5,43,23,456]
let array4 = array2.concat(array3)
for(let i = 1;i<array4.length;i++){
    console.log(array4[i])
}



// 7)შექმენი სია სადაც შეიყვან რიცხვებს,შენი დავალებაა იპოვო სიაში მყოფი რიცცვების კუბების ჯამი
const numbers1212 = [2,5,8]
let sum100 = 0
for(let i = 0;i<numbers1212.length;i++){
        sum100 += numbers1212[i]*numbers1212[i]*numbers1212[i]
}

console.log(sum100)