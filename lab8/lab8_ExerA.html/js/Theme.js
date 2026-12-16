// 1. Show the current year in the footer
document.getElementById('year').textContent = new Date().getFullYear();

// 2. Close the mobile menu after a link is tapped
const menu = document.getElementById('menu');
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});

// 3. Highlight the nav link of the section on screen
const sections = ['home', 'about', 'rooms', 'contact'].map(id => document.getElementById(id));
function highlight() {
  let current = 'home';
  sections.forEach(s => {
    if (s.getBoundingClientRect().top <= 150) current = s.id;
  });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) current = 'contact';
  document.querySelectorAll('.nav-link').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}
window.addEventListener('scroll', highlight);

// 4. "Book" button selects the room in the form
document.querySelectorAll('.book').forEach(btn => {
  btn.addEventListener('click', () => {
    document.getElementById('room').value = btn.dataset.room;
  });
});

// 5. Form validation and success alert
const form = document.getElementById('booking');
const success = document.getElementById('success');
form.addEventListener('submit', event => {
  event.preventDefault();
  const valid = form.checkValidity();
  success.classList.toggle('d-none', !valid);
  if (valid) {
    form.reset();
    form.classList.remove('was-validated');
    success.scrollIntoView({ block: 'center' });
  } else {
    form.classList.add('was-validated');
  }
});