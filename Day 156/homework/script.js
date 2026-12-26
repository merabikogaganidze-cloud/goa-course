// 1)შექმენი createStudent Factory Function, რომელსაც გადაეცემა 3 პარამეტრი:
// - name
// - age
// - grade
// ფუნქციამ უნდა დააბრუნოს ობიექტი, რომელსაც ექნება ეს სამი Property.

// ასევე დაამატე მეთოდები:
// 1. introduce() — გამოიტანოს მოსწავლის სახელი, ასაკი და კლასი.
// 2. isAdult() — დააბრუნოს true, თუ მოსწავლე 18 წლის ან მეტისაა, წინააღმდეგ შემთხვევაში false.
// დამატებითი პირობა:
// - შექმენი 3 მოსწავლე.
// - თითოეული გამოძახებული Factory Function შეინახე ცალკე ცვლადში.
// - გამოიძახე თითოეული ობიექტის ორივე მეთოდი.
function createStudent(name, age, grade) {
  return {
    name: name,
    age: age,
    grade: grade,
    introduce() {
      return this.name + this.age + this.grade;
    },
    is_adult() {
      if (this.age >= 18) {
        return true;
      } else {
        return false;
      }
    },
  };
}

// 2)- brand
// - model
// - priceWow.
// - storage
// ობიექტს უნდა ჰქონდეს შემდეგი მეთოდები:
// 1. showInfo() — გამოიტანოს ტელეფონის სრული ინფორმაცია.
// 2. checkPrice() — თუ ფასი 1000-ზე მეტია, დააბრუნოს "Expensive Phone", სხვა შემთხვევაში "Affordable Phone".
// 3. increasePrice(amount) — მიღებული თანხით გაზარდოს ტელეფონის ფასი.

// დამატებითი პირობა:
// - შექმენი 2 სხვადასხვა ტელეფონი.
// - ორივე შეინახე ცალკე ცვლადში.
// - ერთ-ერთ ტელეფონს გაუზარდე ფასი და შემდეგ გამოიძახე showInfo().
function createPhone(brand, model, price, storage) {
  return {
    brand: brand,
    model: model,
    price: price,
    storage: storage,

    showInformacia() {
      return `${this.brand} ${this.model}, ${this.price} GEL, ${this.storage}`;
    },

    checkprice() {
      if (this.price > 1000) {
        return "expensive phone";
      } else {
        return "cheap phone";
      }
    },

    increaseDaPrice(amount) {
      this.price += amount;
    },
  };
}

let myPhone = createPhone("iphone", "15 plus", 3050, "256GB");
let gamingPhone = createPhone("POCO", "X8 Pro", 1200, "512GB");

myPhone.increaseDaPrice(100);

console.log(myPhone.showInfo());
console.log(gamingPhone.showInfo());
console.log(myPhone.checkprice());
console.log(gamingPhone.checkprice());
// 3)შექმენი createCharacter Factory Function, რომელსაც გადაეცემა:
// - name
// - health
// - damage
// ობიექტს უნდა ჰქონდეს მეთოდები:
// 1. attack() — გამოიტანოს შეტყობინება, რომ პერსონაჟი უტევს და რამდენ Damage-ს აყენებს.
// 2. takeDamage(amount) — მიღებული Damage გამოაკლოს Health-ს.
// 3. isAlive() — დააბრუნოს true, თუ Health 0-ზე მეტია, სხვა შემთხვევაში false.
// 4. showStatus() — გამოიტანოს პერსონაჟის სახელი და დარჩენილი Health.
// დამატებითი პირობა:
// - შექმენი 2 პერსონაჟი.
// - გამოიძახე მათი მეთოდები ისე, რომ ერთ-ერთ პერსონაჟს Health 0-მდე შეუმცირდეს.
function createCharacter(name, health, damage) {
  return {
    name: name,
    health: health,
    damage: damage,

    attack() {
      return `${this.name} attacks and deals ${this.damage} damage!`;
    },

    takeDamage(amount) {
      this.health -= amount;
    },

    isAliveLikly() {
      if (this.health > 0) {
        return true;
      } else {
        return false;
      }
    },

    showingStatus() {
      return `${this.name} has ${this.health} HP left`;
    },
  };
}

let ninja = createCharacter("boxmann", 100, 35);
let robot = createCharacter("B.R.C cretnaid", 150, 50);

console.log(ninja.attack());
ninja.takeDamage(100);

console.log(ninja.showingStatus());
console.log(ninja.isAliveLikly());

console.log(robot.attack());
robot.takeDamage(40);

console.log(robot.showingStatus());
console.log(robot.isAliveLikly());
// 4)შექმენი createBankAccount Factory Function, რომელსაც გადაეცემა:
// - owner
// - balance
// ობიექტს უნდა ჰქონდეს მეთოდები:
// 1. deposit(amount) — ანგარიშზე დაამატოს თანხა.
// 2. withdraw(amount) — ანგარიშიდან გამოიტანოს თანხა, მაგრამ მხოლოდ იმ შემთხვევაში, თუ ბალანსი საკმარისია.
// 3. showBalance() — გამოიტანოს ანგარიშზე არსებული თანხა.
// 4. checkBalance() — თუ ბალანსი 1000-ზე მეტია, დააბრუნოს "Good Balance", სხვა შემთხვევაში "Low Balance".
// დამატებითი პირობა:
// - შექმენი 2 საბანკო ანგარიში.
// - ორივეზე შეასრულე შეტანა და გამოტანა.
// - ორივე ანგარიშის showBalance() გამოიძახე.
function createBankAccount(owner, balance) {
  return {
    owner: owner,
    balance: balance,

    deposit(amount) {
      this.balance += amount;
    },

    take_money(amount) {
      if (this.balance >= amount) {
        this.balance -= amount;
      } else {
        return "You are broke ;)";
      }
    },

    showNonBrokiness() {
      return `${this.owner} has ${this.balance} gel`;
    },

    checkBalance() {
      if (this.balance > 1000) {
        return "rich Balance";
      } else {
        return "poor Balance";
      }
    },
  };
}

let Gio = createBankAccount("jumberi", 700);
let Luka = createBankAccount("Luka", 2000);

console.log(Gio.deposit(500));

console.log(Gio.withdraw(200));

console.log(Luka.deposit(300));
console.log(Luka.withdraw(800));

console.log(Gio.checkBalance());
console.log(Luka.checkBalance());

console.log(Gio.showNonBrokiness());
console.log(Luka.showNonBrokiness());
// 5)შექმენი createProduct Factory Function, რომელსაც გადაეცემა:
// - name
// - price
// - quantity
// ობიექტს უნდა ჰქონდეს მეთოდები:
// 1. showProduct() — გამოიტანოს პროდუქტის სახელი, ფასი და რაოდენობა.
// 2. sell(amount) — შეამციროს რაოდენობა გაყიდული პროდუქტის მიხედვით. გაყიდვა შესრულდეს მხოლოდ მაშინ, თუ საკმარისი რაოდენობაა.
// 3. restock(amount) — დაამატოს პროდუქტის რაოდენობა.
// 4. getTotalValue() — დააბრუნოს პროდუქტის მთლიანი ღირებულება (price * quantity).
// დამატებითი პირობა:
// - შექმენი 3 პროდუქტი.
// - თითოეული შეინახე ცალკე ცვლადში.
// - ერთ პროდუქტზე გაყიდე 3 ერთეული, მეორეს დაამატე მარაგი.
// - ბოლოს გამოიტანე თითოეული პროდუქტის მთლიანი ღირებულება.
function createProduct(name, price, quantity) {
  return {
    name: name,
    price: price,
    quantity: quantity,

    showProduct() {
      return `${this.name} costs ${this.price} GEL.the stock is ${this.quantity}`;
    },

    sell(amount) {
      if (this.quantity >= amount) {
        this.quantity -= amount;
      } else {
        return "Not enough stock!";
      }
    },

    restock(amount) {
      this.quantity += amount;
    },

    value() {
      return this.price * this.quantity;
    },
  };
}

let keyboard = createProduct("keyboard", 120, 10);
let headphones = createProduct("microphone", 90, 15);
let mouse = createProduct("mouse", 60, 8);

keyboard.sell(3);
headphones.restock(5);

console.log(keyboard.showProduct());
console.log(headphones.showProduct());
console.log(mouse.showProduct());

console.log(keyboard.getTotalValue());
console.log(headphones.getTotalValue());
console.log(mouse.getTotalValue());
// 6)შექმენი createAnimal Factory Function, რომელსაც გადაეცემა:
// - name
// - type
// - age
// მეთოდები:
// 1. showInfo() — გამოიტანოს ცხოველის ინფორმაცია.
// 2. makeSound() — გამოიტანოს "The animal makes a sound!".
// შექმენი 2 ცხოველი და შეინახე ცალკე ცვლადებში. გამოიძახე ორივე მეთოდი.
function createAnimal(name, jishi, age) {
  return {
    name: name,
    type: jishi,
    age: age,

    showInfo() {
      return `${this.name} is a ${this.type} and is ${this.age} years old`;
    },

    makeSound() {
      return "The animal makes a sound!";
    },
  };
}

let Dog = createAnimal("Rocky", "Dog", 4);
let Cat = createAnimal("Mochi", "Cat", 2);

console.log(Dog.showInfo());
console.log(petDog.makeSound());

console.log(Cat.showInfo());
console.log(Cat.makeSound());
// 7)შექმენი createBook Factory Function, რომელსაც გადაეცემა:
// - title
// - author
// - pages
// მეთოდები:
// 1. showBook() — გამოიტანოს წიგნის ინფორმაცია.
// 2. checkPages() — თუ გვერდების რაოდენობა 200-ზე მეტია, დააბრუნოს "Long Book", სხვა შემთხვევაში "Short Book".
// შექმენი 3 წიგნი და გამოიძახე მათი მეთოდები.
// 8)შექმენი createPlayer Factory Function, რომელსაც გადაეცემა:
// - name
// - score
// - level
// მეთოდები:
// 1. showInfo() — გამოიტანოს მოთამაშის ინფორმაცია.
// 2. addScore(points) — დაუმატოს მოთამაშეს ქულები.
// 3. levelUp() — გაზარდოს Level 1-ით.
// შექმენი 2 მოთამაშე და ორივეზე გამოიყენე მეთოდები.
function createBook(title, author, pages) {
  return {
    title: title,
    author: author,
    pages: pages,

    book() {
      return `${this.title} by ${this.author}, ${this.pages} pages`;
    },

    thePages() {
      if (this.pages > 200) {
        return "big book";
      } else {
        return "small book";
      }
    },
  };
}

let book1 = createBook("The Hobbit", "Tolkien", 310);
let book2 = createBook("Wonder", "R.J. Palacio", 150);
let book3 = createBook("The Maze Runner", "James Dashner", 250);

console.log(bookOne.book());
console.log(bookOne.thePages());

console.log(bookTwo.book());
console.log(bookTwo.thePages());

console.log(bookThree.book());
console.log(bookThree.thePages());
// 9)შექმენი createCar Factory Function, რომელსაც გადაეცემა:
// - brand
// - model
// - speed
// მეთოდები:
// 1. showInfo() — გამოიტანოს მანქანის ინფორმაცია.
// 2. accelerate(amount) — გაზარდოს სიჩქარე.
// 3. brake(amount) — შეამციროს სიჩქარე.
// შექმენი 3 მანქანა და თითოეულზე გამოიყენე სხვადასხვა მეთოდი.
function createCar(brand, model, speed) {
  return {
    brand: brand,
    model: model,
    speed: speed,

    showInfo() {
      return `${this.brand} ${this.model} is going ${this.speed} km`;
    },

    accelerate(amount) {
      this.speed += amount;
    },

    brake(amount) {
      this.speed -= amount;
    },
  };
}

let car1 = createCar("BMW", "M4", 100);
let car2 = createCar("Mercedes", "AMG", 180);
let car3 = createCar("jiguli", "meti ar vici", 140);

car1.accelerate(50);
car2.brake(60);
car3.accelerate(30);

console.log(car1.showInfo());
console.log(car2.showInfo());
console.log(car3.showInfo());
// 10)შექმენი createPhone Factory Function, რომელსაც გადაეცემა:
// - name
// - battery
// - price
// მეთოდები:
// 1. showInfo() — გამოიტანოს ტელეფონის ინფორმაცია.
// 2. charge(amount) — გაზარდოს ელემენტის პროცენტი.
// 3. usePhone(amount) — შეამციროს ელემენტის პროცენტი.
// შექმენი 2 ტელეფონი და შეამოწმე მეთოდების მუშაობა.
function createPhone(name, battery, price) {
  return {
    name: name,
    battery: battery,
    price: price,

    showInfo() {
      return `${this.name} has ${this.battery} battery and costs ${this.price} GEL`;
    },

    charge(amount) {
      this.battery += amount;
    },

    usePhone(amount) {
      this.battery -= amount;
    },
  };
}

let phone1 = createPhone("ipear 1", 45, 900);
let phone2 = createPhone("i[ear] Z", 80, 650);

phoneNova.charge(30);
phoneNova.usePhone(15);

phoneSpark.usePhone(40);
phoneSpark.charge(10);

console.log(phone1.showInfo());
console.log(phone2.showInfo());
