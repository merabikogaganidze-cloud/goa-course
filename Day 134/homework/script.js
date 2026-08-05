// 1)მოცემულია ორი სია:

let arr1 = [1, 2, 3, 4];
let arr2 = [3, 4, 5, 6];

for (let i = 0;i < arr1.length;i++){
    for(let x = 0;x < arr1.length;x++){
        if(arr1[i] === arr2[x]){
            console.log(arr1[i])
        }
    }
}
// დავალება: Nested loop-ის გამოყენებით დაბეჭდე მხოლოდ ის რიცხვები, რომლებიც ორივე სიაშია.

// 2)მოცემულია:

let colors = ["Red", "Blue", "Green"];
let sizes = ["S", "M", "L"];
for (let i = 0;i < colors.length;i++){
    for(let x = 0;x < sizes.length;x++){
        console.log(colors[i],sizes[x])
    }
}
// დავალება: დაბეჭდე ყველა შესაძლო კომბინაცია.

// 3)დუბლიკატების პოვნა

// მოცემულია:

let numbers = [5, 2, 7, 5, 9, 2];
for (let i = 0;i < numbers.length;i++){
    for(let x = 0;x < numbers.length;x++){
        if(numbers[i] === numbers[x]){
            console.log(numbers[i])
        }
    }
}
// დავალება: Nested loop-ის გამოყენებით იპოვე და დაბეჭდე დუბლირებული რიცხვები.

// 4)6) ერთნაირი სახელების პოვნა

// მოცემულია:

let names = ["Nika", "Gio", "Ana", "Nika", "Ana"];
for (let i = 0;i < names.length;i++){
    for(let x = 0;x < names.length;x++){
        if(names[i] === names[x]){
            console.log(names[i])
        }
    }
}
// დავალება: დაბეჭდე მხოლოდ ის სახელები, რომლებიც მეორდება.

// 5)ყველა მოსწავლისა და საგნის დაწყვილება

// მოცემულია:

let students = ["Nika", "Ana", "Gio"];
let subjects = ["Math", "English"];
for (let i = 0;i < students.length;i++){
    for(let x = 0;x < subjects.length;x++){
        console.log(students[i],subjects[x])
    }
}
// დავალება: დაბეჭდე ყველა შესაძლო წყვილი.
