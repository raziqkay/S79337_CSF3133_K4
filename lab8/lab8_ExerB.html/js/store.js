
// Items added by the user
const cart = [];
const toast = document.getElementById('toast');

// Update badge, list and total
function showCart() {
  document.getElementById('count').textContent = cart.length;

  const list = document.getElementById('list');
  list.innerHTML = '';

  let total = 0;

  // Display empty cart message
  if (cart.length === 0) {
    const li = document.createElement('li');
    li.className = 'list-group-item';
    li.textContent = 'Your cart is empty.';
    list.appendChild(li);
  }

  cart.forEach(item => {
    const li = document.createElement('li');
    li.className = 'list-group-item';
    li.textContent = item.name + ' - RM ' + item.price.toFixed(2);
    list.appendChild(li);
    total += item.price;
  });

  document.getElementById('total').textContent = total.toFixed(2);
}

// Add to Cart buttons
document.querySelectorAll('.add').forEach(button => {
  button.addEventListener('click', () => {
    cart.push({
      name: button.dataset.name,
      price: Number(button.dataset.price)
    });

    showCart();

    toast.querySelector('.toast-body').textContent =
      button.dataset.name + ' added to cart.';

    bootstrap.Toast.getOrCreateInstance(toast).show();
  });
});

// Delete all items from cart
document.getElementById('clearCart').addEventListener('click', () => {
  cart.length = 0;
  showCart();

  toast.querySelector('.toast-body').textContent =
    'All items removed from cart.';

  bootstrap.Toast.getOrCreateInstance(toast).show();
});

// Highlight the clicked nav link and close the mobile menu
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.nav-link').forEach(a =>
      a.classList.remove('active')
    );

    link.classList.add('active');

    const menu = document.getElementById('menu');

    if (menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Contact form message
document.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();

  toast.querySelector('.toast-body').textContent =
    'Message sent. Thank you!';

  bootstrap.Toast.getOrCreateInstance(toast).show();
  event.target.reset();
});
