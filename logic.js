let products = JSON.parse(localStorage.getItem("products")) || [
    { name: "Classic Black", price: 50, category: "men", image: "https://i.imgur.com/8Km9tLL.jpeg" },
    { name: "Rose Gold", price: 80, category: "women", image: "https://i.imgur.com/kf9YH0P.jpeg" },
    { name: "Kid Blue", price: 40, category: "kids", image: "https://i.imgur.com/PxXx1HQ.jpeg" }
  ];
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  
  // PRODUCT DISPLAY WITH FILTERS + SEARCH
  function renderProducts() {
    if (!document.getElementById("product-list")) return;
    let list = document.getElementById("product-list");
    list.innerHTML = "";
  
    let search = document.getElementById("search").value.toLowerCase();
    let category = document.getElementById("categoryFilter").value;
    let price = document.getElementById("priceFilter").value;
  
    let filtered = products.filter(p =>
      p.name.toLowerCase().includes(search) &&
      (category === "all" || p.category === category) &&
      (price === "low" ? p.price < 50 : price === "mid" ? p.price >= 50 && p.price <= 80 : price === "high" ? p.price > 80 : true)
    );
  
    filtered.forEach((p, i) => {
      list.innerHTML += `
        <div class="card">
          <img src="${p.image}">        
          <h3>${p.name}</h3>
          <p>$${p.price}</p>
          <small>${p.category.toUpperCase()}</small><br><br>
          <button class="btn" onclick="addToCart(${i})">Add to Cart</button>
        </div>`;
    });
  }
  
  // EVENT LISTENERS
  if (document.getElementById("search")) {
    document.getElementById("search").oninput = renderProducts;
    document.getElementById("categoryFilter").onchange = renderProducts;
    document.getElementById("priceFilter").onchange = renderProducts;
    renderProducts();
  }
  
  // ADD TO CART
  function addToCart(i) {
    cart.push(products[i]);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
  }
  
  // CART DISPLAY
  if (document.getElementById("cart-items")) {
    let container = document.getElementById("cart-items");
    container.innerHTML = "";
    let total = 0;
  
    cart.forEach((item, i) => {
      total += item.price;
      container.innerHTML += `<div class='glass' style='margin:10px;padding:15px;'>
        <strong>${item.name}</strong> - $${item.price}
      </div>`;
    }); 
    document.getElementById("cart-total").innerText = "Total: $" + total;
}

// CHECKOUT (Stripe Placeholder)
function checkout() {
  alert("Stripe checkout coming soon! This will redirect to payment page.");
}

// ADMIN ADD
if (document.getElementById("admin-form")) {
  document.getElementById("admin-form").onsubmit = e => {
    e.preventDefault();
    let name = pname.value;
    let price = Number(pprice.value);
    let image = pimage.value;
    let category = pcategory.value;

    products.push({ name, price, image, category });
    localStorage.setItem("products", JSON.stringify(products));

    alert("Product added!");
  };
}