
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

//  add item section
let cart = [];
let total = 0;

function renderCart() {
  const cartBody = document.getElementById("cartBody");
  cartBody.innerHTML = "";

  if (cart.length === 0) {
    cartBody.innerHTML = `<tr>
      <td colspan="3" class="empty">No items added</td>
    </tr>`;
    document.getElementById("total").innerText = 0;
    return;
  }

  cart.forEach((item, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${item.name}</td>
      <td>₹${item.price}</td>
    `;
    cartBody.appendChild(row);
  });

  document.getElementById("total").innerText = total;
}

function addItem(name, price) {
  cart.push({ name, price });
  total += price;
  renderCart();
}

function removeItem(name, price) {
  const index = cart.findIndex(item => item.name === name);
  if (index !== -1) {
    cart.splice(index, 1);
    total -= price;
    renderCart();
  }
}

function bookNow() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;

  if (!name || !email || !phone) {
    alert("Please fill all details");
    return;
  }

  if (cart.length === 0) {
    alert("Please add at least one service");
    return;
  }

  document.getElementById("successMsg").innerText =
    "Booking successful! We will contact you soon.";

  cart = [];
  total = 0;
  renderCart();
}
