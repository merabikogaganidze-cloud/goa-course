// 1)შექმენი Function Declaration, რომელიც მასივში ამატებს ახალ ელემენტს push()-ის გამოყენებით.

// პარამეტრები:

// array (სადაც ემატება ელემენტი)
// value (რაც ემატება)

// ფუნქცია უნდა გამოიძახო და გადასცე შესაბამისი არგუმენტები 
const Declaration = (array,value) => {
    array.push(value)
    return array
}

console.log(Declaration())
// 2)შექმენი Arrow Functison, რომელიც მასივიდან ბოლო ელემენტს შლის pop()-ით და აბრუნებს მიღებულ მასივს.

// გამოიძახე ფუნქცია.
const Declaration3 = (array,value) => {
    array.pop()
    return array
}
 
console.log(Declaration3())
// 3)შექმენი Function Expression, რომელიც მასივიდან პირველ ელემენტს შლის shift()-ის გამოყენებით.
const Declaration2 = (array,value) => {
    array.shift()
    return array
}

console.log(Declaration2())
// გამოიძახე ფუნქცია.

// 4)შექმენი Arrow Function, რომელიც მასივის დასაწყისში ამატებს ელემენტს unshift()-ით.

// ფუნქციას გადაეცეს:

// array
// value

// შემდეგ გამოიძახე.
const Declaration4 = (array,value) => {
    array.unshift(value)
    return array
}

console.log(Declaration4())
// 5)შექმენი Function Declaration, რომელიც პარამეტრად მიიღებს მასივს და დააბრუნებს მის სიგრძეს (length).

// გამოიძახე ფუნქცია.
const Declaration5 = (value) => {
    return value.length
}

console.log(Declaration5())
// 6)შექმენი Function Expression, რომელიც შეამოწმებს გადაცემული მნიშვნელობა მასივია თუ არა Array.isArray()-ის გამოყენებით.

// გამოიძახე ფუნქცია:

// მასივზე
// სტრინგზე
// რიცხვზე
const Declaration6 = (array,value) => {
    
    return array.isarray(value)
}

console.log(Declaration6())
// 7)შექმენი Function Expression.

// ფუნქციამ:

// დაამატოს ახალი ელემენტი push()-ით;
// დაბეჭდოს ახალი მასივი;
// დაბეჭდოს მასივის სიგრძე (length).
const Declaration7 = (array,value) => {
    array.push(value)
    return array
    return array.length
}

console.log(Declaration7)
// 8)შექმენი Arrow Function.

// ფუნქციამ:

// ჯერ დაამატოს ელემენტი unshift()-ით;
// შემდეგ წაშალოს პირველი ელემენტი shift()-ით;
// დაბეჭდოს საბოლოო მასივი.
const Declaration8 = (array,value) => {
    array.unshift(value)
    array.shift
    return array
}

console.log(Declaration8)
// 9)შექმენი Function Expression, რომელიც:

// იღებს მასივს;
// ამატებს ერთ ელემენტს push()-ით;
// ამატებს ერთ ელემენტს unshift()-ით;
// შლის ბოლო ელემენტს pop()-ით;
// შლის პირველ ელემენტს shift()-ით;
// ბოლოს ბეჭდავს:
// საბოლოო მასივს;
// მის length-ს;
// Array.isArray()-ის შედეგს.

// გამოიძახე ფუნქცია.
const Declaration9 = (array,value) => {
    array.push(value)
    array.unshift(value)
    array.shift()
    array.pop()
    return array
    return array.length
    return array.isArray(value)
}

console.log(Declaration9)
