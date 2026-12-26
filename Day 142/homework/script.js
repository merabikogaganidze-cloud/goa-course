// 1)
numbers = [12, 7, 24, 8, 15, 30];
// .some() — შეამოწმე, არის თუ არა ერთი მაინც 20-ზე მეტი.
// .every() — შეამოწმე, არის თუ არა ყველა რიცხვი დადებითი.
// .filter() — დატოვე მხოლოდ 10-ზე მეტი რიცხვები.
// .map() — ყველა რიცხვი გაამრავლე 2-ზე.
let something = numbers.some((item) => {
  return item > 20;
});

let something2 = numbers.every((item) => {
  return item > 0;
});

let something3 = numbers.filter((item) => {
  return item > 10;
});

let something4 = numbers.map((item) => {
  return item * 2;
});

// 2)
scores = [65, 82, 91, 74, 55, 88];
// .some() — მიიღო თუ არა ვინმემ 90 ან მეტი.
// .every() — ყველა ქულა არის თუ არა 50-ზე მეტი.
// .filter() — დატოვე მხოლოდ 80-ზე მეტი ქულები.
// .reduce() — იპოვე ყველა ქულის ჯამი.
let somethin = scores.some((item) => {
  return item > 90;
});
console.log(result);

let somethin2 = scores.every((item) => {
  return item > 50;
});
console.log(result);

let somethin3 = scores.filter((item) => {
  return item > 80;
});
console.log(result);

let somethin4 = scores.reduce((acc, s) => {
  return acc + s;
});

// 3)

// გამოიტანე:
let some3 = numbers.some((item) => {
  return item % 2 !== 0;
});

let some1 = numbers.every((item) => {
  return item % 2 === 0;
});

let some2 = numbers.filter((item) => {
  return item % 2 === 0;
});

let k45 = numbers.map((item) => {
  return item * 3;
});

// არის თუ არა ერთი მაინც კენტი რიცხვი — .some()
// არის თუ არა ყველა რიცხვი ლუწი — .every()
// დატოვე მხოლოდ ლუწი რიცხვები — .filter()
// თითოეული რიცხვი გაამრავლე 3-ზე — .map()

// 4)
let names = ["Giorgi", "Nika", "Ana", "Luka", "Dato"];
// .some() — არის თუ არა "Ana" სიაში.
// .every() — ყველა სახელი იწყება თუ არა დიდი ასოთი.
// .filter() — დატოვე მხოლოდ ის სახელები, რომელთა სიგრძეც 4-ზე მეტია.
// .map() — ყველა სახელი გადაიყვანე uppercase-ში.
let something0 = names.some((item) => {
  return item === "Ana";
});

let something1023 = names.every((item) => {
  return item === item[0].toUpperCase();
});

let something12034 = names.filter((item) => {
  return item.length > 4;
});

let something120345 = names.map((item) => {
  return item.toUpperCase();
});
// 5)  numbers = [5, 12, 18, 3, 25, 40, 7];

// გამოიყენე რამდენიმე iterator:

// შეამოწმე .some()-ით, არის თუ არა 30-ზე მეტი რიცხვი.
// შეამოწმე .every()-ით, არის თუ არა ყველა რიცხვი 3-ზე მეტი.
// .filter()-ით დატოვე მხოლოდ ლუწი რიცხვები.
// .map()-ით ლუწი რიცხვები გაამრავლე 2-ზე.
// .reduce()-ით იპოვე მიღებული რიცხვების ჯამი.
let somethi = numbers.some((item) => {
  return item > 30;
});

let something23 = numbers.every((item) => {
  return item > 3;
});

let somethi4 = numbers.filter((item) => {
  return item % 2 === 0;
});

let something125 = numbers.map((item) => {
  return item * 2;
});

let somethin434 = scores.reduce((acc, s) => {
  return acc + s;
});
// 6)  numbers = [10, 15, 22, 8, 31, 44, 17, 50];

// შექმენი პროგრამა, რომელიც:

// ამოწმებს .some()-ით, არის თუ არა 40-ზე მეტი რიცხვი;
// ამოწმებს .every()-ით, არის თუ არა ყველა რიცხვი დადებითი;
// .filter()-ით იღებს მხოლოდ ლუწ რიცხვებს;
// .map()-ით თითოეულ ლუწ რიცხვს უმატებს 10-ს;
// .reduce()-ით ითვლის საბოლოო array-ს ჯამს.

let somethigh = numbers.some((item) => {
  return item > 40;
});

let somethinghf23 = numbers.every((item) => {
  return item > 0;
});

let somehfthi4 = numbers.filter((item) => {
  return item % 2 === 0;
});

let somethinhfgg125 = somehfthi4.map((item) => {
  return item + 10;
});

let somethin564 = scores.reduce((acc, s) => {
  return acc + s;
});
