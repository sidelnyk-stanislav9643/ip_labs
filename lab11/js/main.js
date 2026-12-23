// Завдання 1: Іменована функція — максимум із двох чисел
function findMax(a, b) {
    return a >= b ? a : b;
}

// Завдання 2: Функціональний вираз — різниця (a - b)
const subtract = function (a, b) {
    return a - b;
};

// Завдання 3: Стрілкова функція — квадратний корінь з n
const sqrt = (n) => (n < 0 ? NaN : Math.sqrt(n));

// Завдання 4: Рекурсивна функція — сума перших n членів геометричної прогресії
function geometricProgression(n, a, r) {
    if (n <= 0) return 0;
    if (n === 1) return a;
    return a * Math.pow(r, n - 1) + geometricProgression(n - 1, a, r);
}

// Завдання 5: Замикання — дільник для переданого числа
function createDivider(divisor) {
    return function (number) {
        if (divisor === 0) return NaN;
        return number / divisor;
    };
}

// Завдання 6*: Колбек для Set
function processSet(set, callback) {
    set.forEach((element) => {
        callback(element);
    });
}

// Перевірка у консолі
console.log("Завдання 1 (max 12, 27):", findMax(12, 27));
console.log("Завдання 2 (15 - 6):", subtract(15, 6));
console.log("Завдання 3 (sqrt 81):", sqrt(81));
console.log("Завдання 4 (geom n=4, a=2, r=3):", geometricProgression(4, 2, 3));

const divideBy2 = createDivider(2);
console.log("Завдання 5 (10 / 2):", divideBy2(10));

const mySet = new Set([4, 8, 12]);
console.log("Завдання 6* (елементи Set):");
processSet(mySet, (item) => {
    console.log("Елемент / 2:", item / 2);
});