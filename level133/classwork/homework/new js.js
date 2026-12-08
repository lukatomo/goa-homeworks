
const products = [];

let currentFilter = "all";

const form = document.getElementById("productForm");
const nameInput = document.getElementById("name");
const priceInput = document.getElementById("price");
const imageInput = document.getElementById("image");
const categoryInput = document.getElementById("category");
const descriptionInput = document.getElementById("description");

const productsContainer = document.getElementById("products");
const message = document.getElementById("message");
const productCount = document.getElementById("productCount");
const filterButtons = document.querySelectorAll("[data-filter]");

const categoryNames = {
  tecnic: "ტექნიკა",
  housthings: "სახლის ნივთები",
  clothes: "ტანსაცმელი"
};

// პროდუქტის დამატება
form.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const price = Number(priceInput.value);
  const image = imageInput.value.trim();
  const category = categoryInput.value;
  const description = descriptionInput.value.trim();

  if (!name || !image || !description || !category) {
    showMessage("შეავსე ყველა ველი!", false);
    return;
  }

  if (!Number.isFinite(price) || price <= 0 || price > 100000000) {
    showMessage("შეიყვანე სწორი ფასი!", false);
    return;
  }

  if (!Object.hasOwn(categoryNames, category)) {
    showMessage("აირჩიე სწორი კატეგორია!", false);
    return;
  }

  let imageURL;

  try {
    imageURL = new URL(image);

    if (imageURL.protocol !== "https:" &&
        imageURL.protocol !== "http:") {
      throw new Error("Invalid URL");
    }
  } catch {
    showMessage("შეიყვანე ფოტოს სწორი URL!", false);
    return;
  }

  // პროდუქტის ობიექტი
  const product = {
    id: Date.now() + Math.random(),
    name: name,
    price: price,
    image: imageURL.href,
    category: category,
    description: description
  };

  // ობიექტის დამატება მასივში
  products.push(product);

  form.reset();
  currentFilter = "all";

  updateActiveButton();
  renderProducts();

  showMessage("პროდუქტი წარმატებით დაემატა! ✅", true);
});

// შეტყობინება
function showMessage(text, success) {
  message.textContent = text;
  message.style.color = success ? "#86efac" : "#fca5a5";
}

// ფილტრაციის ღილაკები
filterButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    currentFilter = button.dataset.filter;

    updateActiveButton();
    renderProducts();
  });
});

// აქტიური ღილაკი
function updateActiveButton() {
  filterButtons.forEach(function(button) {
    button.classList.toggle(
      "active",
      button.dataset.filter === currentFilter
    );
  });
}

// პროდუქტების გამოტანა
function renderProducts() {
  productsContainer.replaceChildren();

  const filteredProducts = currentFilter === "all"
    ? products
    : products.filter(function(product) {
        return product.category === currentFilter;
      });

  productCount.textContent =
    `ნაჩვენებია ${filteredProducts.length} / ${products.length} პროდუქტი`;

  if (filteredProducts.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = products.length === 0
      ? "ჯერ პროდუქტები არ დაგიმატებია 🛍️"
      : "ამ კატეგორიაში პროდუქტები არ არის.";

    productsContainer.appendChild(empty);
    return;
  }

  filteredProducts.forEach(function(product) {
    const card = document.createElement("article");
    card.className = "card";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;
    img.loading = "lazy";

    img.addEventListener("error", function() {
      img.alt = "ფოტო ვერ ჩაიტვირთა";
      img.removeAttribute("src");
    });

    const content = document.createElement("div");
    content.className = "card-content";

    const category = document.createElement("span");
    category.className = "category";
    category.textContent = categoryNames[product.category];

    const title = document.createElement("h3");
    title.textContent = product.name;

    const description = document.createElement("p");
    description.className = "description";
    description.textContent = product.description;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = `${product.price.toFixed(2)} ₾`;

    content.append(category, title, description, price);
    card.append(img, content);

    productsContainer.appendChild(card);
  });
}

renderProducts();
