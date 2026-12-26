// 1)შექმენი ობიექტი student შემდეგი თვისებებით:
let student = {
    name: "Goga",
    surname: "Chalauri",
    age: 20,
    score: 75,
    showInfo: function(){
        console.log(this.name,this.surname,this.age,this.score)
    },
    
    checkScore: function(){
        if(this.score >=90){
            console.log("შესანიშნავი შედეგი!")
        }

        else if(this.score >=70){
            console.log("კარგი შედეგი!")
        }

        else{
            console.log("მეტი მეცადინეობაა საჭირო!")
        }
    }
}

// მოთხოვნები:
// 1. შექმენი showInfo() მეთოდი, რომელიც this-ის გამოყენებით გამოიტანს მოსწავლის სახელს, გვარს, ასაკსა და ქულას.

// 2. შექმენი checkScore() მეთოდი:
//    - თუ ქულა 90 ან მეტია, გამოიტანე "შესანიშნავი შედეგი!".
//    - თუ ქულა 70 ან მეტია, გამოიტანე "კარგი შედეგი!".
//    - სხვა შემთხვევაში გამოიტანე "მეტი მეცადინეობაა საჭირო!".
// 3. გამოიძახე ჯერ checkScore() მეთოდი და ბოლოს showInfo()-ით გამოიტანე ინფორმაცია.

student.checkScore()
student.showInfo()
console.group(JSON){
    
}
let player = {
    name: "Shadow",
    _health: 100,
    _energy: 80,
    level: 1,
    getHealth(){
        console.log(player._health)
    },
    getEnergy(){
        console.log(player._energy)
    },
    showInfo(){
        console.log(player._health,player._energy,player._level)
    }
};

player._energy = 987
player._health = 657
player.showInfo()
// 1)შექმენი getHealth() მეთოდი, რომელიც დააბრუნებს მოთამაშის ჯანმრთელობას (_health).

// 2)შექმენი getEnergy() მეთოდი, რომელიც დააბრუნებს მოთამაშის ენერგიას (_energy).

// 3)შექმენი showInfo() მეთოდი, რომელიც გამოიტანს მოთამაშის სახელს, ჯანმრთელობას, ენერგიასა და დონეს.

// 4)სცადე ობიექტის გარედან _health-ისა და _energy-ის შეცვლა. შემდეგ გამოიძახე showInfo() და დააკვირდი შედეგს.