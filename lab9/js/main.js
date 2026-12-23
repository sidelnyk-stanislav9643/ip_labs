// === Завдання 1: Hoisting (підняття змінних) ===
console.log("--- Завдання 1: Hoisting ---");

console.log(a); // undefined (оголошення var піднімається та ініціалізується як undefined)
var a = 10;
console.log(a); // 10

// console.log(b); // ReferenceError: Cannot access 'b' before initialization (TDZ)
let b = 20;
console.log(b); // 20

// console.log(c); // ReferenceError: Cannot access 'c' before initialization (TDZ)
const c = 30;
console.log(c); // 30


// === Завдання 2: Область видимості (Scope) ===
console.log("--- Завдання 2: Scope ---");

function testScope() {
    if (true) {
        var x = 5;    // функціональна область видимості
        let y = 10;   // блокова область видимості
        const z = 15; // блокова область видимості
    }
    console.log("x після if:", x); // 5 (доступна в межах усієї функції)
    // console.log(y); // ReferenceError: y is not defined (недоступна поза блоком if)
    // console.log(z); // ReferenceError: z is not defined (недоступна поза блоком if)
}
testScope();


// === Завдання 3: Приведення типів ===
console.log("--- Завдання 3: Приведення типів ---");

console.log('5 + "5" =', 5 + "5");             // "55" (число приводиться до рядка — конкатенація)
console.log('"5" - 2 =', "5" - 2);             // 3 (рядок приводиться до числа)
console.log("true + false =", true + false);   // 1 (true -> 1, false -> 0)
console.log("null + 1 =", null + 1);           // 1 (null -> 0)
console.log("undefined + 1 =", undefined + 1); // NaN (undefined не перетворюється на коректне число)
console.log("0 == false =", 0 == false);       // true (нестроге порівняння з приведенням типів)
console.log("0 === false =", 0 === false);     // false (строге порівняння без приведення типів)


// === Завдання 4: const та Object.freeze() ===
console.log("--- Завдання 4: const і Object.freeze() ---");

const person = {
    name: "John",
    age: 30
};

person.age = 31;
person.city = "New York";
console.log("Після зміни властивостей:", person); // { name: "John", age: 31, city: "New York" }

// person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable (переприсвоїти посилання не можна)

Object.freeze(person); // Робимо об'єкт незмінним
person.age = 50;       // Ігнорується (у strict mode викликає TypeError)
person.country = "USA"; // Нова властивість не додається
console.log("Після Object.freeze():", person); // { name: "John", age: 31, city: "New York" }


// === Завдання 5: Визначення типу значення ===
console.log("--- Завдання 5: checkType ---");

function checkType(value) {
    return typeof value;
}

console.log("checkType(10):", checkType(10));           // "number"
console.log('checkType("Hello"):', checkType("Hello")); // "string"
console.log("checkType(null):", checkType(null));       // "object" (історична особливість JavaScript)
