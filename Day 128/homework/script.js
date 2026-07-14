// შექმენი ფუნქცია addNumber(arr, num), რომელიც მასივის ბოლოში დაამატებს გადაცემულ რიცხვს და დააბრუნებს განახლებულ მასივს.

const addNumber = (arr, num) =>{
    arr.push(num)
    return arr
}

console.log(addNumber([12,53,34,6,574,45],353409))
// 2. pop()

// შექმენი ფუნქცია removeLast(arr), რომელიც წაშლის ბოლო ელემენტს და დააბრუნებს მასივს.

// const fruits = ["apple", "banana", "kiwi", "orange"];
const removeLast = () =>{
    const fruits = ["apple", "banana", "kiwi", "orange"]
    fruits.pop()
    return fruits
}

console.log(removeLast())
// 3. shift()

// შექმენი ფუნქცია removeFirst(arr), რომელიც წაშლის პირველ ელემენტს და დააბრუნებს მასივს.

// const colors = ["red", "blue", "green", "black"];
const removeFirst = () =>{
    const colors = ["red", "blue", "green", "black"]
    color.shift()
    return color
}

console.log(removeFirst)
// 4. unshift()

// შექმენი ფუნქცია addFirst(arr, value), რომელიც მასივის დასაწყისში დაამატებს ახალ ელემენტს.

// const names = ["Luka", "Nika", "Ana"];
const addFirst = (value) =>{
    const names = ["Luka", "Nika", "Ana"]
    names.unshift(value)
    return names
}

console.log(addFirst("Merabi"))
// 5. push() + pop()

// შექმენი ფუნქცია replaceLast(arr, value), რომელიც:

// წაშლის ბოლო ელემენტს.
// მის ნაცვლად დაამატებს ახალ მნიშვნელობას.
// const numbers = [10, 20, 30, 40];
const replaceLast = (value) =>{
    const numbers = [10, 20, 30, 40]
    numbers.pop()
    numbers.push(value)
    return numbers 
}

console.log(replaceLast(50))
// 6. shift() + unshift()

// შექმენი ფუნქცია replaceFirst(arr, value), რომელიც:

// წაშლის პირველ ელემენტს.
// მის ნაცვლად ჩასვამს ახალ ელემენტს.
// const animals = ["cat", "dog", "bird"];
const replaceFirst = (value) =>{
    const numbers = ["cat", "dog", "bird"]
    numbers.shift()
    numbers.unshift(value)
    return numbers 
}

console.log(replaceFirst("T-rex"))
// 7. splice()

// შექმენი ფუნქცია removeMiddle(arr), რომელიც წაშლის შუა ელემენტს.

// const numbers = [10, 20, 30, 40, 50]
const removeMiddle = () =>{
    const numbers = [10, 20, 30, 40, 50]
    numbers.splice(2,1)
    return numbers 
}

console.log(removeMiddle())
// 8)splice()

// შექმენი ფუნქცია insertElement(arr, index, value), რომელიც ჩასვამს value-ს გადაცემულ ინდექსზე.

// const letters = ["A", "B", "D", "E"];

// შედეგი (index = 2, value = "C"):

// ["A", "B", "C", "D", "E"]
const insertElement = (index, value) =>{
    const letters = ["A", "B", "D", "E"]
    letters.splice(1,index,value)
    return letters 
}

console.log(removeMiddle(0,"C"))
// 9. slice()

// შექმენი ფუნქცია copyPart(arr), რომელიც დააბრუნებს მხოლოდ მეორე, მესამე და მეოთხე ელემენტებს.

// const arr = const  = (index, value) =>{

const copyPartcopyPart = () =>{
    const letters = ["A", "B", "D", "E"]
    letters.slice(2,4)
    return letters 
}

console.log(copyPartcopyPart())
// 10)შექმენი ფუნქცია mergeArrays(arr1, arr2), რომელიც გააერთიანებს ორ მასივს.

// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];
const copyPart = () =>{
    const arr1 = [1, 2, 3];
    const arr2 = [4, 5, 6]
    const le = arr1.concat(arr2)
    return le
}

console.log(copyPart())
// 11)შექმენი ფუნქცია makeSentence(arr), რომელიც სიტყვების მასივიდან შექმნის წინადადებას.

// const words = ["JavaScript", "is", "awesome"];

// შედეგი:

// "JavaScript is awesome"
const copyPartt = () =>{
    const words = ["JavaScript", "is", "awesome"];
    const leb = words.join(" ")
    return leb
}

console.log(copyPartt())
// 12)შექმენი ფუნქცია removeByValue(arr, value), რომელიც:

// იპოვის ელემენტის ინდექსს indexOf()-ით.
// წაშლის მას splice()-ის გამოყენებით.
// const numbers = [5, 10, 15, 20, 25];

const removeByValue=(value,index)=>{
    const numbers = [5, 10, 15, 20, 25]
    let index = numbers.indexOf(value)
    numbers.splice(index,1)
    return numbers
}

console.log(removeByValue(15,3))

// 13)შექმენი ფუნქცია splitWords(text), რომელიც წინადადებას დაყოფს სიტყვების მასივად.

// const text = "JavaScript is awesome";

// შედეგი:

// ["JavaScript", "is", "awesome"]

const splitWords=(text)=>{
    let ll = text.split(" ")
    return ll
}

console.log(splitWords("JavaScript is awesome"))

