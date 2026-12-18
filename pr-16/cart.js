const cartList = document.querySelector('.cart-list');
const emptyCart = document.querySelector('.basket-empty');

window.addEventListener('click', function (event) {
  const button = event.target.closest('[data-cart]');
  if (!button) return;

  const card = button.closest('.product');
  const productInfo = {
    id: card.dataset.id,
    image: card.querySelector('img').getAttribute('src'),
    name: card.querySelector('h3').textContent,
    quantity: Number(card.querySelector('[data-counter]').textContent),
    price: card.dataset.price
  };

  const cartItemHTML = `
    <article class="cart-item" data-id="${productInfo.id}">
      <img src="${productInfo.image}" alt="">
      <div>
        <strong>${productInfo.name}</strong>
        <div class="cart-price">${productInfo.price} грн</div>
        <div>Кількість: <span data-counter>${productInfo.quantity}</span></div>
      </div>
    </article>`;
  cartList.insertAdjacentHTML('beforeend', cartItemHTML);
  emptyCart.hidden = true;
});


