// linia groga
const title = document.querySelector('#title a');
const stripe = document.querySelector('#stripe');
const rect = title.getBoundingClientRect();
stripe.style.top = (rect.bottom + window.scrollY - 65) + 'px';
stripe.style.width = rect.right + 'px';

// mida del subtitol
const h3 = document.querySelector('h3');
if (h3) h3.style.width = rect.width + 'px';