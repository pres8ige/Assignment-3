let products = [
  {
    id: 1,
    name: "Laptop",
    price: 55000,
    cat: "Electronics",
    rating: 5,
    img: "https://via.placeholder.com/200",
  },
  {
    id: 2,
    name: "Mobile",
    price: 25000,
    cat: "Electronics",
    rating: 4,
    img: "https://via.placeholder.com/200",
  },
  {
    id: 3,
    name: "Headphones",
    price: 3000,
    cat: "Accessories",
    rating: 4,
    img: "https://via.placeholder.com/200",
  },
  {
    id: 4,
    name: "Smart Watch",
    price: 7000,
    cat: "Accessories",
    rating: 5,
    img: "https://via.placeholder.com/200",
  },
];

let cart = [];

function renderProducts() {
  let search = document.getElementById("searchBox").value.toLowerCase();
  let cat = document.getElementById("categoryFilter").value;
  let html = "";

  products
    .filter((p) => {
      return (
        p.name.toLowerCase().includes(search) && (cat == "all" || p.cat == cat)
      );
    })
    .forEach((p) => {
      let stars = "★".repeat(p.rating);
      html += `
   <div class="col-md-3 mb-4">
    <div class="card p-3 text-center">
      <img src="${p.img}">
      <h5>${p.name}</h5>
      <p class="star">${stars}</p>
      <p>₹${p.price}</p>
      <button class="btn btn-warning" onclick="addToCart(${p.id})">Add to Cart</button>
    </div>
   </div>`;
    });

  document.getElementById("productList").innerHTML = html;
}

function addToCart(id) {
  let item = cart.find((p) => p.id == id);
  if (item) item.qty++;
  else {
    let p = products.find((x) => x.id == id);
    cart.push({ ...p, qty: 1 });
  }
  updateCart();
}

function updateCart() {
  let html = "",
    total = 0,
    count = 0;
  cart.forEach((i) => {
    total += i.price * i.qty;
    count += i.qty;
    html += `<tr>
   <td>${i.name}</td>
   <td>${i.qty}</td>
   <td>₹${i.price * i.qty}</td>
  </tr>`;
  });
  document.getElementById("cartItems").innerHTML = html;
  document.getElementById("cartTotal").innerText = total;
  document.getElementById("cartCount").innerText = count;
}

document.getElementById("searchBox").addEventListener("input", renderProducts);
document
  .getElementById("categoryFilter")
  .addEventListener("change", renderProducts);

renderProducts();
