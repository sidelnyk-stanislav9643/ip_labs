// === Завдання 1: Hoisting ===
console.log("--- Завдання 1 ---");

console.log(a); // undefined (var піднімається та ініціалізується значенням undefined)
var a = 10;

// console.log(b); // ReferenceError: Cannot access 'b' before initialization (TDZ)
let b = 20;

// console.log(c); // ReferenceError: Cannot access 'c' before initialization (TDZ)
const c = 30;


// === Завдання 2: Область видимості (Scope) ===
console.log("--- Завдання 2 ---");

function testScope() {
    if (true) {
        var x = 5;    // функціональна область видимості
        let y = 10;   // блокова область видимості
        const z = 15; // блокова область видимості
    }
    console.log(x); // 5 (доступна після блоку if)
    // console.log(y); // ReferenceError: y is not defined
    // console.log(z); // ReferenceError: z is not defined
}
testScope();


// === Завдання 3: Приведення типів ===
console.log("--- Завдання 3 ---");

console.log(5 + "5");        // "55" (число приводиться до рядка — конкатенація)
console.log("5" - 2);        // 3 (рядок приводиться до числа)
console.log(true + false);   // 1 (true -> 1, false -> 0)
console.log(null + 1);       // 1 (null -> 0)
console.log(undefined + 1);  // NaN (undefined не перетворюється на число)
console.log(0 == false);     // true (нестроге порівняння з приведенням типів)
console.log(0 === false);    // false (строге порівняння без приведення типів)


// === Завдання 4: const та Object.freeze() ===
console.log("--- Завдання 4 ---");

const person = {
    name: "John",
    age: 30
};

person.age = 31;
person.city = "New York";
console.log(person); // { name: "John", age: 31, city: "New York" } (вміст об'єкта змінюється)

// person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable

Object.freeze(person); // Заморожуємо об'єкт
person.age = 50;       // Не зміниться (у звичайному режимі ігнорується)
person.country = "USA"; // Нова властивість не додасться
console.log(person); // { name: "John", age: 31, city: "New York" }


// === Завдання 5: Визначення типу значення ===
console.log("--- Завдання 5 ---");

function checkType(value) {
    return typeof value;
}

console.log(checkType(10));      // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null));    // "object" (історична особливість JavaScript)