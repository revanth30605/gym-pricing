// Toggle between monthly & yearly prices
const toggle = document.getElementById('toggle');
const prices = document.querySelectorAll('.price');

toggle.addEventListener('change', () => {
  prices.forEach(price => {
    price.textContent = toggle.checked 
      ? price.dataset.yearly 
      : price.dataset.monthly;
  });
});
