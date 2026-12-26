// 1)მოცემულია:

let student = {
  name: "Nika",
  age: 20,
  city: "Tbilisi",
  course: "JavaScript",
  score: 92
}

let students2 = Object.keys(student)
console.log(students2)
console.log(students2.length)

// დავალება:

// გამოიყენე Object.keys() და:
if (students2.length> 4){
    console.log("Student has many properties")
}

else{
    console.log("Student has few properties")
}
// დაბეჭდე ობიექტის ყველა key.
// დაბეჭდე რამდენი key აქვს ობიექტს.

// თუ key-ების რაოდენობა 4-ზე მეტია, დაბეჭდე:
// "Student has many properties"

// წინააღმდეგ შემთხვევაში:
// "Student has few properties".

// 2)მოცემულია:

let product = {
  name: "Laptop",
  price: 1500,
  brand: "Lenovo",
  inStock: true
}

// დავალება:
console.log(Object.value(product))
// გამოიყენე Object.values() და:

// დაბეჭდე ობიექტის ყველა value.

// 1)შექმენით ობიექტი თქვენს შესახებ  ,იქნება name  , surname , age , adress და ასევე იქნება მეთოდი რომელიც გამოიტანს ინფორმაციას თქვენს შესახებ , გამოიძახეთ მეთოდი რომ ნახოთ შედეგი
let obiekti = {
  name: "mero",
  price: 5,
  age: 11,
  adress: "ledzava",
  functia(){
    console.log("me var " +  obiekti.name  + ". var " + obiekti.age.toString() + " wlis da visvri tops")
  }
}

console.log(obiekti.functia())
// 2)შექმენით ობიექტი car სადაც იქნება model , color , year 

// ასევე მეთოდი სახელად carSound რომელიც კონსოლში გამოიტანს  --> "ეს მანქანა რომელსაც ქვია ... გამოსცემს შემდეგ ხმას :wroom wroom wroom" გამოიძახე ეს მეთოდი რომ ნახო შედეგი
let obiekti2 = {
  model: "ჟიგული",
  price: 700,
  year: 1979,
  adress: "ledzava",
  functiaaa(){
    console.log("es mancana romelsac qvia  "+ obiekti.model + " wroom wrooms mtlad vr idzaxis mara kaia")
  }
}

console.log(obiekti2.functiaaa())