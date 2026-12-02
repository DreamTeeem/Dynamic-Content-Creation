
const productNameInput = document.getElementById("product-name");
const productPriceInput = document.getElementById("product-price");
const addProductButton = document.getElementById("add-product");
const cart = document.getElementById("cart");
const totalPriceSpan = document.getElementById("total-price");


let totalPrice = 0;

function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}

function removeItem(event) {
  const item = event.target.closest("li");
  const price = parseFloat(item.dataset.price);

  updateTotalPrice(-price);
  item.remove();
}

addProductButton.addEventListener("click", function() {
  const productName = productNameInput.value.trim();
  const priceText = productPriceInput.value.trim();
  const productPrice = Number(priceText);

  if (productName === "" || priceText === "" ||
      !Number.isFinite(productPrice) || productPrice <= 0) {
    alert("Please enter a product name and a valid price.");
    return;
  }

  console.log(productName, productPrice);

const cartItem = document.createElement("li");

cartItem.classList.add("cart-item");

cartItem.dataset.price = productPrice;

cartItem.textContent = `${productName} - $${productPrice.toFixed(2)}`;

const removeButton = document.createElement("button");

removeButton.textContent = "Remove";

removeButton.addEventListener("click", removeItem);

cartItem.appendChild(removeButton);


cart.appendChild(cartItem);

updateTotalPrice(productPrice);

});
