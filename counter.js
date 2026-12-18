window.addEventListener('click', function (event) {
  const button = event.target.closest('[data-action]');
  if (!button) return;

  const wrapper = button.closest('.counter-wrapper');
  if (!wrapper) return;

  const counter = wrapper.querySelector('[data-counter]');
  const quantity = Number(counter.textContent);
  if (button.dataset.action === 'plus') {
    counter.textContent = quantity + 1;
  } else if (button.dataset.action === 'minus' && quantity > 1) {
    counter.textContent = quantity - 1;
  }
});

