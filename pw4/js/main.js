// Спільний прототип для сутностей магазину (прототипне наслідування)
const ShopEntityPrototype = {
    getSummary: function () {
        return `${this.role}: ${this.name}`;
    }
};

// 1. Product: назва, ціна, категорія
function Product(title, price, category) {
    this.title = title;
    this.price = price;
    this.category = category;
    this.role = "Товар";
    this.name = title;
}

Product.prototype = Object.create(ShopEntityPrototype);
Product.prototype.constructor = Product;

Product.prototype.getDetails = function () {
    return `${this.title} [${this.category}] — ${this.price} грн`;
};

// 2. Order: список товарів, загальна сума, метод додавання товару
function Order(orderId) {
    this.orderId = orderId;
    this.role = "Замовлення";
    this.name = `#${orderId}`;
    this.items = [];
    this.total = 0;
}

Order.prototype = Object.create(ShopEntityPrototype);
Order.prototype.constructor = Order;

Order.prototype.addProduct = function (product) {
    this.items.push(product);
    this.total += product.price;
    console.log(`До замовлення #${this.orderId} додано: ${product.getDetails()}`);
};

Order.prototype.showItems = function () {
    console.log(`--- ${this.getSummary()} (сума: ${this.total} грн) ---`);
    if (this.items.length === 0) {
        console.log("  Товарів немає.");
        return;
    }
    for (let i = 0; i < this.items.length; i++) {
        console.log(`  ${i + 1}. ${this.items[i].getDetails()}`);
    }
};

// 3. Customer: ім'я, список замовлень, метод перегляду замовлень
function Customer(name) {
    this.name = name;
    this.role = "Клієнт";
    this.orders = [];
}

Customer.prototype = Object.create(ShopEntityPrototype);
Customer.prototype.constructor = Customer;

Customer.prototype.addOrder = function (order) {
    this.orders.push(order);
};

Customer.prototype.viewOrders = function () {
    console.log(`=== Замовлення клієнта: ${this.name} ===`);
    if (this.orders.length === 0) {
        console.log("  Замовлень ще немає.");
        return;
    }
    for (let i = 0; i < this.orders.length; i++) {
        const order = this.orders[i];
        console.log(`  Замовлення #${order.orderId} — ${order.total} грн (позицій: ${order.items.length})`);
    }
};

// Тестові об'єкти та перевірка методів
const laptop = new Product("Ноутбук", 32500, "Комп'ютерна техніка");
const mouse = new Product("Бездротова миша", 950, "Аксесуари");
const keyboard = new Product("Механічна клавіатура", 2400, "Аксесуари");

const order1 = new Order(1801);
order1.addProduct(laptop);
order1.addProduct(mouse);
order1.showItems();

const order2 = new Order(1802);
order2.addProduct(keyboard);
order2.showItems();

const customer = new Customer("Станіслав Сідельник");
customer.addOrder(order1);
customer.addOrder(order2);
customer.viewOrders();

console.log("Прототип Product наслідує ShopEntityPrototype:", Object.getPrototypeOf(Product.prototype) === ShopEntityPrototype);
console.log("Прототип Order наслідує ShopEntityPrototype:", Object.getPrototypeOf(Order.prototype) === ShopEntityPrototype);
console.log("Прототип Customer наслідує ShopEntityPrototype:", Object.getPrototypeOf(Customer.prototype) === ShopEntityPrototype);
