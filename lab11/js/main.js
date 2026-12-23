// Лабораторна робота №11 — Варіант 2 (Сідельник Станіслав, ЕП-42, №18)

// Завдання 1: Іменована функція findMax(a, b)
function findMax(a, b) {
    return a >= b ? a : b;
}

// Завдання 2: Функціональний вираз subtract(a, b)
const subtract = function (a, b) {
    return a - b;
};

// Завдання 3: Стрілкова функція sqrt(n)
const sqrt = (n) => (n < 0 ? NaN : Math.sqrt(n));

// Завдання 4: Рекурсивна функція geometricProgression(n, a, r)
function geometricProgression(n, a, r) {
    if (n <= 0) return 0;
    if (n === 1) return a;
    return a * (r ** (n - 1)) + geometricProgression(n - 1, a, r);
}

// Завдання 5: Функція-замикання createDivider(divisor)
function createDivider(divisor) {
    return function (number) {
        if (divisor === 0) return NaN;
        return number / divisor;
    };
}

// Завдання 6*: Колбек для множини Set
function processSet(set, callback) {
    set.forEach((element) => {
        callback(element);
    });
}

// --- Перевірка результатів у консолі ---
console.log("Завдання 1 — findMax(18, 42):", findMax(18, 42));
console.log("Завдання 2 — subtract(50, 18):", subtract(50, 18));
console.log("Завдання 3 — sqrt(144):", sqrt(144));
console.log("Завдання 4 — geometricProgression(4, 2, 3):", geometricProgression(4, 2, 3));

const divideBy4 = createDivider(4);
console.log("Завдання 5 — createDivider(4)(36):", divideBy4(36));

const numbersSet = new Set([10, 20, 30, 40]);
console.log("Завдання 6* — processSet:");
processSet(numbersSet, (value) => {
    console.log(`Елемент ${value}, квадрат = ${value * value}`);
});
