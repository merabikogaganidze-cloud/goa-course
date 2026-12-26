// 1)ექმენი ობიექტი student, რომელსაც ექნება შემდეგი properties:

let student = {
    name : "Nika",
    age : 20,
    course: "JavaScript",
    city: "Tbilisi"
}


// შემდეგ:

// name გამოიტანე dot notation-ით.
// age გამოიტანე bracket notation-ით.
// დაამატე ახალი property email მნიშვნელობით "nika@gmail.com".
// დაამატე ახალი property grade მნიშვნელობით 95.
// city შეცვალე "Batumi"-თ.
// წაშალე age.
// ბოლოს console.log()-ით გამოიტანე მთელი ობიექტი.
console.log(student.name)
console.log(student["age"])


student.property_email = "nika@gmail.com"
student.property_grade = 95

student.city = "batumi"

delete student.age
// 2)შექმენი ობიექტი product:

let product = {
    name: "Laptop",
    price: 2500,
    brand: "Lenovo",
    category: "Electronics"
}

// შეასრულე შემდეგი:
console.log(product.name)
console.log(product["price"])
student.city = "batumi"
product.price = 2200
product.brand = "Asus"
product["stock property"] = 15
product["stock property"] = 15
product["product color"] = "black"
console.log(product["price"])
delete product.category
console.log(product)
// გამოიტანე name dot notation-ით.
// გამოიტანე price bracket notation-ით.
// შეცვალე price და გახადე 2200.
// შეცვალე brand და გახადე "Asus".
// დაამატე stock property მნიშვნელობით 15.
// დაამატე "product color" property მნიშვნელობით "Black".
// გამოიტანე "product color" მხოლოდ bracket notation-ით.
// წაშალე category.
// ბოლოს გამოიტანე მთელი product ობიექტი.


// 3)შექმენი ობიექტი car შემდეგი მონაცემებით:

let car =  {
    brand: "BMW",
    model: "X5",
    year: 2020,
    price: 45000
}

// შემდეგ:
console.log(car.brand)
console.log(car["model"])
car.year = 2024
car.price = 50000
product.brand = "Asus"
car["color"] = "black"
car["engine type"] = "diesel"
car["isNew"] = true
console.log(car["engine type"])
delete car.price
console.log(car)
// გამოიტანე brand dot notation-ით.
// გამოიტანე model bracket notation-ით.
// year შეცვალე 2024-ით.
// price შეცვალე 50000-ით.
// დაამატე color property მნიშვნელობით "Black".
// დაამატე "engine type" property მნიშვნელობით "Diesel".
// გამოიტანე "engine type" bracket notation-ით.
// წაშალე price.
// დაამატე ახალი property isNew მნიშვნელობით true.
// საბოლოოდ გამოიტანე მთელი ობიექტი.


// 4)შექმენი ობიექტი character:

let char = {
    name: "Knight",
    level: 10,
    health: 100,
    weapon: "Sword"
}

// შეასრულე:

// გამოიტანე პერსონაჟის name.
// გამოიტანე health bracket notation-ით.
// პერსონაჟის level გაზარდე 1-ით.
// health შეცვალე 80-ით.
// დაამატე armor property მნიშვნელობით "Steel Armor".
// დაამატე "favorite weapon" property მნიშვნელობით "Sword".
// გამოიტანე "favorite weapon" bracket notation-ით.
// წაშალე weapon.
// დაამატე ახალი weapon მნიშვნელობით "Axe".

// შემდეგ:

console.log(char.name)
console.log(char["health"])
char.level += 1
char.health = 80
char.armor = "steel armor"
char["favorite weapon"] = "sword"
console.log(char["favorite weapon"])
delete char.weapon
char.weapon = "axe"


// 5)შექმენი ტელეფონის ობიექტი:
let phone = {
    brand: "apple",
    model: "iphone 15",
    price: 3000,
    storage: "128gb"
}

// შემდეგ ტელეფონი "განაახლე":

// გამოიტანე brand dot notation-ით.
// გამოიტანე model bracket notation-ით.
// ფასი შეცვალე 2700-ით.
// storage შეცვალე "256GB"-ით.
// დაამატე color → "Black".
// დაამატე "screen size" → 6.1.
// გამოიტანე "screen size" bracket notation-ით.
// წაშალე price.
// დაამატე ახალი price → 2800.
// ბოლოს გამოიტანე მთელი ობიექტი.

console.log(phone.brand)
console.log(phone["model"])
phone.price = 2700
phone.storage = "256gb"
phone.color = "black"
phone["screen size"] = 6.1
console.log(phone["screen size"])
delete phone.price
phone.price = 2800
console.log(phone)
// 6)
let item = {
    name: "magic sword",
    damage: 50,
    price: 300,
    rarity: "rare"
}

// თამაშში ნივთის მონაცემები უნდა განაახლო:

// damage გახადე 75
// price გახადე 500
// დაამატე level → 10
// დაამატე "special ability" → "Fire Attack"
// გამოიტანე "special ability" bracket notation-ით
// წაშალე rarity
// დაამატე ახალი rarity → "Epic"
// დაამატე isAvailable → true
// ბოლოს გამოიტანე მთელი ობიექტი.

item.damage = 75
item.price = 500
item.level = 10
item["special ability"] = "fire attack"
console.log(item["special ability"])
delete item.rarity
item.rarity = "epic"
item.isAvailable = true
console.log(item)



