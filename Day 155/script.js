let player = {
    _name: "Shadow",
    _health: 100,
    _energy: 80,
    _level: 1,
    _experience: 0,
    _isAlive: true,
    get name(){
        return this._name
    },

    set name2(name){
        if(name.length >= 3){
            this._name = name
        }

        else{
            return("Name must contain at least 3 characters!")
        }
    },

    get health(){
        return this._health
    },

    set health2(item){
        if(item >0 && item <= 100){
            this._health = item
            this._isAlive = true
        }

        else if(item <= 0){
            this._isAlive = false
        }

    },
    get energy(){
        return this._energy
    },

    set energy(item){
        if(item >0 && item <= 100){
            return this._energy
        }

        else if(item >0 && item > 100){
            return "!!Error!!"
        }
    },

    set experience(item){
        if(this.item < 0 ){
            return
        }

        if(item >= 100){
            this_level += 1
            this_experience -= 100
        }

        else if(item >= 200){
            this_level += 2
            this_experience -= 200
        }
        
    },

    get level(){
        return this.level
    },

    get isAlive(){
        return this.isAlive
    }


};

player.name2 = "giobro"
console.log(player.health)



// მოთხოვნები:
// 1. შექმენი name getter, რომელიც აბრუნებს პერსონაჟის სახელს.

// 2. შექმენი name setter:
//    - სახეlლი უნდა შეიცავდეს მინიმუმ 3 სიმბოლოს.
//    - თუ პირობა სრულlდება, შეცვალე _name.
//    - წინააღმდეგ შემთხვევაში გამოიტანე შეტყობინება: "Name must contain at least 3 characters!".
// 3. შექმენი health getter, რომელიც აბრუნებს პერსონაჟის ჯანმრთელობის რაოდენობას.
// 4. შექმენი lhealth setter:
//    - ჯანმრთელlობა უნდა იყოს 0-დან 100-ის ჩათვლით.
//    - თუ გადაცემული მნიშვნელობა ამ დიაპაზონშია, შეცვალე _health.
//    - თუ ჯანმრთელობა გlახდება 0, _isAlive უნდა გახდეს false.
//    - თუ ჯანმრთელობა 0-ზე მეტია, _isAlive უნდა გახდეს true.
//    - არასწორი მნიშვნელობის შემთხვევაში გამოიტანე "Invalid health value!".
// 5. შექმენი energy getter და setter:
//    - ენერგია უნდა იყოს 0-დან 100-ის ჩათვლით.
//    - თუ ენერგია 0-ზე ნაკლებია ან 100-ზე მეტია, მნიშვნელობა არ შეცვალო და გამოიტანე შეცდომის შეტყობინება.
// 6. შექმენი experience setter:
//    - გამოცდილება არ შეიძლება იყოს უარყოფითი.
//    - თუ გამოცდილება 100-ს ან მეტს მიაღწევს, პერსონაჟის _level უნდა გაიზარდოს 1-ით და _experience-ს გამოაკლდეს 100.
//    - თუ გამოცდილება 200-ს მიაღწევს, დონე შესაბამისად ორჯერ უნდა გაიზარდოს.
// 7. შექმენი level getter, რომელიც აბრუნებს პერსონაჟის მიმდინარე დონეს.
// 8. შექმენი isAlive getter, რომელიც აბრუნებს პერსონაჟი ცოცხალია თუ არა.

