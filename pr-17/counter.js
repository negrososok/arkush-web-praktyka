window.addEventListener('click', function (event) {
  const button = event.target.closest('[data-action]');
  if (!button) return;

  const wrapper = button.closest('.counter-wrapper');
  if (!wrapper) return;

  const counter = wrapper.querySelector('[data-counter]');
  const quantity = Number(counter.textContent);
  if (button.dataset.action === 'plus') {
    counter.textContent = quantity + 1;
  } else if (button.dataset.action === 'minus') {
    const item = button.closest('.cart-item');
    if (item && quantity === 1) {
      item.remove();
      const basket = document.querySelector('.basket');
      basket.querySelector('.basket-empty').hidden = !!basket.querySelector('.cart-item');
    } else if (quantity > 1) {
      counter.textContent = quantity - 1;
    }
  }
});

