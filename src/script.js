// --- Cart logic ---
function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function setCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productName) {
  const cart = getCart();
  cart.push(productName);
  setCart(cart);
  alert(productName + " added to cart!");
}

function updateCartCount() {
  const cart = getCart();
  document.querySelectorAll('#cart-count').forEach(el => {
    el.textContent = cart.length;
  });
}

// --- Cart Page ---
function renderCartItems() {
  const cartItems = document.getElementById('cart-items');
  if (!cartItems) return;
  const cart = getCart();
  cartItems.innerHTML = '';
  if (cart.length === 0) {
    document.getElementById('cart-empty').style.display = 'block';
    return;
  }
  document.getElementById('cart-empty').style.display = 'none';
  cart.forEach((item, i) => {
    const li = document.createElement('li');
    li.textContent = item;
    cartItems.appendChild(li);
  });
}

function clearCart() {
  setCart([]);
  renderCartItems();
}

// --- Reviews ---
function getReviews() {
  return JSON.parse(localStorage.getItem('reviews')) || [];
}

function setReviews(reviews) {
  localStorage.setItem('reviews', JSON.stringify(reviews));
  renderReviews();
}

function renderReviews() {
  const reviewsList = document.getElementById('reviews-list');
  if (!reviewsList) return;
  const reviews = getReviews();
  reviewsList.innerHTML = '';
  reviews.forEach(review => {
    const div = document.createElement('div');
    div.className = 'review-entry';
    div.innerHTML = `<strong>${review.name}</strong> (${review.rating}⭐):<br>${review.text}`;
    reviewsList.appendChild(div);
  });
}

// --- Review Form ---
function setupReviewForm() {
  const form = document.getElementById('review-form');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('reviewer').value;
    const text = document.getElementById('review-text').value;
    const rating = document.getElementById('review-rating').value;
    const reviews = getReviews();
    reviews.push({ name, text, rating });
    setReviews(reviews);
    form.reset();
    alert("Thank you for your review!");
  });
}

// --- Like Button (per product) ---
function setupLikeButtons() {
  document.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      btn.classList.toggle('liked');
      btn.textContent = btn.classList.contains('liked') ? '💖 Liked' : '👍 Like';
    });
  });
}

// --- On page load ---
document.addEventListener('DOMContentLoaded', function() {
  updateCartCount();
  renderCartItems();
  renderReviews();
  setupReviewForm();
  setupLikeButtons();
});

// Simple carousel slider
let currentSlide = 0;
const images = document.querySelectorAll(".carousel-image");
if (images.length) {
    setInterval(() => {
        images[currentSlide].classList.remove("active");
        currentSlide = (currentSlide + 1) % images.length;
        images[currentSlide].classList.add("active");
    }, 2000); // Change slide every 2 seconds
}