 let student = {
    _name: "Nika",
    _surname: "Beridze",
    _age: 17,
    _grade: 85,
    get name(){
        return this._name
    },

    set name(name){
        if(name.length > 2){
            return this._name
        }
    },

    get age(){
        return this._age
    },

    set age(age){
        if(age > 6 < 25){
            return this._age
        }
    },

    get fullName(){
        return this._name + " " + this._surname
    },

    set age(age){
        if(age >= 50){
            return this._age
        }
    }

};


// მოთხოვნები:
// 1. შექმენი name getter და setter.
// 2. name setter-მა არ უნდა მიიღოს 2 სიმბოლოზე ნაკლები სახელი.
// 3. შექმენი age getter და setter.
// 4. ასაკი უნდა იყოს 6-დან 25 წლამდე. სხვა შემთხვევაში გამოიტანე "Invalid age!".
// 5. შექმენი fullName getter, რომელიც დააბრუნებს სახელსა და გვარს ერთად.
// 6. შექმენი isPassed getter, რომელიც შეამოწმებს, აქვს თუ არა მოსწავლეს 50 ან მეტი ქულა.

let character = {
    _name: "Shadow",
    _health: 100,
    _energy: 80,
    _level: 1,
    get name(){
        return this._name
    },

    set (name){
        if(name.length > 3){
            this._name = name
        }
    },

    get health(){
        return this._health
    },

    set (h){
        if(h < 1){
            return "DEAD"
        }
    },

    get energy(){
        return this._health
    },

    set(energy){
        if(energy > 0 < 100){
            return this._energy
        }
    },

    get status(){
        return this._status
    },

    set(status){
        if(this._health >0){
            return "alive"
        }

        else{
            return "dead"
        }
    },
};




// მოთხოვნები:
// 1. name getter და setter — სახელი უნდა შეიცავდეს მინიმუმ 3 სიმბოლოს.
// 2. health getter და setter — ჯანმრთელობა უნდა იყოს 0-დან 100-მდე.
// 3. თუ health გახდება 0, პერსონაჟი მკვდრად უნდა ჩაითვალოს.
// 4. energy getter და setter — ენერგია უნდა იყოს 0-დან 100-მდე.
// 5. level getter — დააბრუნოს პერსონაჟის მიმდინარე დონე.
// 6. შექმენი status getter, რომელიც დააბრუნებს:
//    - "Alive" — თუ health მეტია 0-ზე.
//    - "Dead" — თუ health უდრის 0-ს.

// 3)შექმენი bankAccount ობიექტი:
let bankAccount = {
    _owner: "Giorgi",
    _balance: 1500,
    _accountNumber: "GE123456",
    get owner(){
        return this._owner
    },

    set (name){
        if(name.length > 0){
            return this._name
    }},
}
// მოთხოვნები:
// 1. შექმენი owner getter და setter. მფლობელის სახელი არ უნდა იყოს ცარიელი.
// 2. შექმენი balance getter და setter. ბალანსი არ უნდა იყოს უარყოფითი.
// 3. შექმენი accountNumber getter.
// 4. შექმენი accountStatus getter:
//    - თუ ბალანსი 0-ზე მეტია — "Active".
//    - თუ ბალანსი 0-ის ტოლია — "Empty".
// 5. შექმენი isPremium getter, რომელიც შეამოწმებს, არის თუ არა ბალანსი 10 000-ზე მეტი.