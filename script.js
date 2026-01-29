const products = [
  {
    name: "T-Shirt",
    price: 799,
    category: "clothing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },
  {
    name: "Jeans",
    price: 1599,
    category: "clothing",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d"
  },
  {
    name: "Sneakers",
    price: 2999,
    category: "clothing",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772"
  },
  {
    name: "Smartphone",
    price: 18999,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  },
  {
    name: "Headphones",
    price: 3499,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd"
  },
  {
    name: "Laptop",
    price: 55999,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
  },
  {
    name: "Watch",
    price: 2999,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
  },
  {
    name: "Sunglasses",
    price: 1499,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083"
  },
  {
    name: "Backpack",
    price: 2199,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
  }
];

const productList = document.getElementById("productList");

function displayProducts(items) {
  productList.innerHTML = "";

  items.forEach(product => {
    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="category">${product.category}</p>
        <p class="price">₹${product.price}</p>
        <button class="buy-btn">Buy Now</button>
      </div>
    `;

    productList.appendChild(div);
  });
}

function filterItems(category) {
  if (category === "all") {
    displayProducts(products);
  } else {
    displayProducts(products.filter(p => p.category === category));
  }
}

displayProducts(products);
