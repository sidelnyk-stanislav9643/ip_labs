console.log("Програма запущена!");

// Завдання 1: Матриця з 1 та 0 розміром n * n
let n = Number(prompt("Завдання 1. Введіть розмір матриці n (наприклад, 5):"));

if (Number.isInteger(n) && n >= 1) {
    console.log("--- Завдання 1: Матриця ---");

    for (let r = 0; r < n; r++) {
        let row = "";
        for (let c = 0; c < n; c++) {
            row += ((r + c) % 2 === 0 ? "1" : "0") + " ";
        }
        console.log(row.trim());
    }
} else {
    console.log("Завдання 1: некоректне n.");
}

// Завдання 2: Геометричний ряд S = a + a*r + a*r^2 + ... + a*r^(n-1)
let a = Number(prompt("Завдання 2. Введіть перший елемент a:"));
let rRatio = Number(prompt("Завдання 2. Введіть співвідношення r:"));
let count = Number(prompt("Завдання 2. Введіть кількість членів n:"));

if (!Number.isNaN(a) && !Number.isNaN(rRatio) && Number.isInteger(count) && count >= 1) {
    let sum = 0;
    let term = a;
    let series = "";

    for (let i = 0; i < count; i++) {
        sum += term;
        series += (i === 0 ? "" : " + ") + term.toFixed(2);
        term *= rRatio;
    }

    console.log("--- Завдання 2: Ряд ---");
    console.log("Ряд: " + series);
    console.log("Сума S = " + sum.toFixed(4));
} else {
    console.log("Завдання 2: некоректні дані.");
}

// Завдання 3: Калькулятор у циклі while(true) зі switch
console.log("--- Завдання 3: Калькулятор ---");

while (true) {
    let op = prompt("Введіть операцію (+, -, *, /, %) або 'end' для виходу:");

    if (op === null) {
        alert("Роботу завершено.");
        break;
    }

    op = op.trim();
    if (op === "end") {
        alert("Вихід з калькулятора.");
        break;
    }

    let x = Number(prompt("Введіть перше число:"));
    let y = Number(prompt("Введіть друге число:"));

    if (Number.isNaN(x) || Number.isNaN(y)) {
        alert("Помилка: введіть коректні числа.");
        continue;
    }

    let res;
    switch (op) {
        case "+":
            res = x + y;
            break;
        case "-":
            res = x - y;
            break;
        case "*":
            res = x * y;
            break;
        case "/":
            if (y === 0) {
                alert("Ділення на нуль неможливе.");
                continue;
            }
            res = x / y;
            break;
        case "%":
            if (y === 0) {
                alert("Остача від ділення на нуль неможлива.");
                continue;
            }
            res = x % y;
            break;
        default:
            alert("Невідома операція. Використовуйте +, -, *, /, % або 'end'.");
            continue;
    }

    alert(`${x} ${op} ${y} = ${res}`);
    console.log(`${x} ${op} ${y} = ${res}`);
}