// barra del títol
title = document.querySelector('#title');
stripe = document.querySelector('#stripe');
rect = title.getBoundingClientRect();
stripe.style.top = (rect.bottom + window.scrollY - 5) + 'px';
stripe.style.width = (rect.left + rect.width) + 'px';

// 