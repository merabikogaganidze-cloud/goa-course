// შექმენით ორი სია სადაც მოათავსებთ სახელებს


// თქვენი დავალებააა რომ გამოიტანოთ სიიდან ისეთი სახელები რომელი სახელების სიგრძეც არის ტოლი

// გამოიყენეთ nested loops 

let one =["mero","gio","mindia"]
let two =["mero","giorgi","mindia"]
for(let i = 0;i < one.length;i++){
    for(let j = 0;j < two.length;j++){
    if (one[i].length === two[i].length){
        console.log(one[i])
    }
}}


// 2) მოცემულია:

let arr1 = [2, 4, 6];
let arr2 = [3, 5];

// Nested Loop-ის გამოყენებით დაბეჭდე ყველა შესაძლო ნამრავლი.
for(let i = 0;i < arr1.length;i++){
    for(let j = 0;j < arr2.length;j++){

        console.log(one[j] * one[i])

}}
// შედეგი:

