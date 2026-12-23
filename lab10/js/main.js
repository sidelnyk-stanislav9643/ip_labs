// Лабораторна робота №10 — Варіант 2 (Сідельник Станіслав, ЕП-42, №18)
console.log("Програма запущена! (Варіант 2)");

// === Завдання 1: Матриця з 1 та 0 розміром n * n ===
console.log("--- Завдання 1: Матриця n * n ---");
const rawN = prompt("Завдання 1. Введіть розмір матриці n (ціле число >= 1, наприклад 5):");
const n = rawN === null ? NaN : Number(rawN.trim());

if (Number.isInteger(n) && n >= 1) {
    for (let i = 0; i < n; i++) {
        let line = "";
        for (let j = 0; j < n; j++) {
            line += (i + j) % 2 === 0 ? "1 " : "0 ";
        }
        console.log(line.trim());
    }
} else {
    console.log("Завдання 1: введено некоректне значення n.");
}

// === Завдання 2: Числовий ряд S = a + a*r + a*r^2 + ... + a*r^(n-1) ===
console.log("--- Завдання 2: Геометричний ряд ---");
const rawA = prompt("Завдання 2. Введіть перший член ряду a:");
const rawR = prompt("Завдання 2. Введіть знаменник (співвідношення) r:");
const rawCount = prompt("Завдання 2. Введіть кількість членів ряду n:");

const a = rawA === null ? NaN : Number(rawA.trim());
const r = rawR === null ? NaN : Number(rawR.trim());
const count = rawCount === null ? NaN : Number(rawCount.trim());

if (Number.isFinite(a) && Number.isFinite(r) && Number.isInteger(count) && count >= 1) {
    let sum = 0;
    let current = a;
    const terms = [];

    for (let k = 0; k < count; k++) {
        terms.push(Number(current.toFixed(4)));
        sum += current;
        current *= r;
    }

    console.log("Ряд:", terms.join(" + "));
    console.log("Сума ряду S =", Number(sum.toFixed(4)));
} else {
    console.log("Завдання 2: введено некоректні параметри ряду.");
}

// === Завдання 3: Калькулятор у нескінченному циклі while(true) зі switch ===
console.log("--- Завдання 3: Калькулятор ---");

while (true) {
    const rawOp = prompt("Введіть операцію (+, -, *, /, %) або 'end' для виходу:");

    if (rawOp === null) {
        alert("Роботу калькулятора скасовано.");
        break;
    }

    const op = rawOp.trim().toLowerCase();
    if (op === "end") {
        alert("Завершення роботи калькулятора.");
        break;
    }

    if (!["+", "-", "*", "/", "%"].includes(op)) {
        alert("Невідома операція. Допустимі: +, -, *, /, % або 'end'.");
        continue;
    }

    const rawFirst = prompt("Введіть перше число:");
    const rawSecond = prompt("Введіть друге число:");

    if (rawFirst === null || rawSecond === null) {
        alert("Введення скасовано. Вихід.");
        break;
    }

    const first = Number(rawFirst.trim());
    const second = Number(rawSecond.trim());

    if (!Number.isFinite(first) || !Number.isFinite(second)) {
        alert("Помилка: потрібно ввести коректні числа.");
        continue;
    }

    let result;
    switch (op) {
        case "+":
            result = first + second;
            break;
        case "-":
            result = first - second;
            break;
        case "*":
            result = first * second;
            break;
        case "/":
            if (second === 0) {
                alert("Помилка: ділення на нуль неможливе.");
                continue;
            }
            result = first / second;
            break;
        case "%":
            if (second === 0) {
                alert("Помилка: остача від ділення на нуль неможлива.");
                continue;
            }
            result = first % second;
            break;
    }

    const message = `${first} ${op} ${second} = ${result}`;
    alert(message);
    console.log(message);
}
