const basket = document.querySelector('.basket');
const checkout = basket.querySelector('.checkout');

function toggleCartStatus() {
  const hasItems = basket.querySelector('.cart-item') !== null;
  basket.querySelector('.basket-empty').hidden = hasItems;
  checkout.hidden = !hasItems;
}

function calcCartPrice() {
  let total = 0;
  for (const item of basket.querySelectorAll('.cart-item')) {
    const price = Number(item.dataset.price);
    const quantity = Number(item.querySelector('[data-counter]').textContent);
    total += price * quantity;
  }
  checkout.querySelector('.total-price').textContent = total;
}

toggleCartStatus();
calcCartPrice();

