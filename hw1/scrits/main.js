/////// 1 завдання
let hello = 'hello';
let owu = 'owu';
let com = 'com';
let ua = 'ua';
let num1 = 1;
let num2 = 10;
let num3 = -999;
let num4 = 123;
let float1 = 3.14;
let float2 = 2.7;
let num5 = 16;
let isTrue = true;
let isFalse = false;

console.log(hello);
console.log(owu);
console.log(com);
console.log(ua);
console.log(num1);
console.log(num2);
console.log(num3);
console.log(num4);
console.log(float1);
console.log(float2);
console.log(num5);
console.log(isTrue);
console.log(isFalse);

///2 завдання
let firstName = 'Мирослав';
let middleName = 'Станіславович';
let lastName = 'Зінченко';

let person = firstName + ' ' + middleName + ' ' + lastName;
console.log(person);

///3 завдання
let a = 100;
let b = '100';
let c = true;

console.log(typeof a); // number
console.log(typeof b); // string
console.log(typeof c); // boolean

///4 завдання
let firstNamePrompt = prompt('Введіть ваше ім\'я');
let middleNamePrompt = prompt('Введіть ваше по-батькові');
let agePrompt = prompt('Введіть ваш вік');
///щоб у 4-му завданні вік можна було вводити тільки числа,
// можна використати перевірку, щоб переконатися, що введене значення є числом
///але цього ще в уроках не проходили
console.log('Ім\'я: ' + firstNamePrompt);
console.log('По-батькові: ' + middleNamePrompt);
console.log('Вік: ' + agePrompt);
