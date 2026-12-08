// ცარიელი სია (მასივი), სადაც შეინახება პროდუქტების ობიექტები
let products = [];

// HTML ელემენტების წამოღება DOM-იდან
const productNameInput = document.getElementById('productName');
const productPriceInput = document.getElementById('productPrice');
const addProductBtn = document.getElementById('addProductBtn');
const productList = document.getElementById('productList');
const filterGreaterBtn = document.getElementById('filterGreater');
const filterLessBtn = document.getElementById('filterLess');
const showAllBtn = document.getElementById('showAll');

// ფუნქცია პროდუქტების ეკრანზე დარენდერებისთვის
function renderProducts(itemsToRender) {
    // ვასუფთავებთ არსებულ სიას
    productList.innerHTML = '';

    // თითოეული პროდუქტისთვის ვქმნით li ელემენტს
    itemsToRender.forEach(product => {
        const li = document.createElement('li');
        li.textContent = `${product.name} - ${product.price} ₾`;
        productList.appendChild(li);
    });
}

// ღილაკზე დაჭერისას პროდუქტის დამატება ობიექტის სახით
addProductBtn.addEventListener('click', () => {
    const name = productNameInput.value.trim();
    const price = Number(productPriceInput.value);

    // ვალიდაცია: შევამოწმოთ ცარიელი ხომ არ არის ინფუთები
    if (name === '' || isNaN(price) || productPriceInput.value === '') {
        alert('გთხოვთ, შეიყვანოთ სწორი სახელი და ფასი!');
        return;
    }

    // ვქმნით ახალ ობიექტს
    const newProduct = {
        name: name,
        price: price
    };

    // ვამატებთ ობიექტს მასივში
    products.push(newProduct);

    // დარენდერება
    renderProducts(products);

    // ინფუთების გასუფთავება
    productNameInput.value = '';
    productPriceInput.value = '';
});

// +500 products: ფილტრაცია 500-ზე მეტ ფასზე
filterGreaterBtn.addEventListener('click', () => {
    const filtered = products.filter(product => product.price > 500);
    renderProducts(filtered);
});

// -500 products: ფილტრაცია 500-ზე ნაკლებ ფასზე
filterLessBtn.addEventListener('click', () => {
    const filtered = products.filter(product => product.price < 500);
    renderProducts(filtered);
});

// ყველა პროდუქტის ხელახლა გამოჩენა
showAllBtn.addEventListener('click', () => {
    renderProducts(products);
});