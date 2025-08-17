// ===== Masala 1 (Harorat hisoblagich) =====
let temperature = +prompt("Bugun havo harorati necha daraja?");
let weatherDB = {
    today: temperature,
    isCold: temperature < 15,
    isHot: temperature > 30
};
weatherDB.tomorrow = +prompt("Ertaga havo haroratini taxmin qiling");

console.log(weatherDB);

// ===== Masala 2 (Do‘kon narxlari) =====
let productCount = +prompt("Nechta mahsulot sotib oldingiz?");
let shopDB = {
    count: productCount,
    items: [],
    totalPrice: 0
};

for (let i = 0; i < productCount; i++) {
    let name = prompt("Mahsulot nomini yozing");
    let price = +prompt("Narxini yozing");
    shopDB.items.push({ name: name, price: price });
    shopDB.totalPrice += price;
}

console.log(shopDB);

// ===== Masala 1 (Sonlar ustida amallar) =====
let num1 = +prompt("Birinchi sonni kiriting");
let num2 = +prompt("Ikkinchi sonni kiriting");

let numbers = [num1, num2];
let result = {
    sum: num1 + num2,
    difference: num1 - num2,
    product: num1 * num2,
    quotient: num1 / num2
};

console.log(result);

// ===== Masala 3 (Toq va juft sonlar) =====
let howMany = +prompt("Nechta son kiritmoqchisiz?");
let arr = [];

for (let i = 0; i < howMany; i++) {
    arr.push(+prompt(`${i + 1}-sonni kiriting`));
}

let result2 = {
    even: arr.filter(n => n % 2 === 0),
    odd: arr.filter(n => n % 2 !== 0)
};

result2.evenCount = result2.even.length;
result2.oddCount = result2.odd.length;

console.log(result2);

// ===== Masala 4 (Matn ustida ishlash) =====
let text = prompt("Biror gap yozing");
let textDB = {
    original: text,
    length: text.length,
    wordCount: text.trim().split(/\s+/).length,
    upper: text.toUpperCase(),
    lower: text.toLowerCase()
};

console.log(textDB);
