const card = document.querySelector('.product');
const counter = card.querySelector('[data-counter]');
const plus = card.querySelector('[data-action="plus"]');
const minus = card.querySelector('[data-action="minus"]');

plus.addEventListener('click', function () {
  counter.textContent = Number(counter.textContent) + 1;
});

minus.addEventListener('click', function () {
  if (Number(counter.textContent) > 1) {
    counter.textContent = Number(counter.textContent) - 1;
  }
});

