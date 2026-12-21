// linia groga
const title = document.querySelector('#title a');
const stripe = document.querySelector('#stripe');
const h3 = document.querySelector('h3');

function updateStripe() {
	const rect = title.getBoundingClientRect();
	if (window.innerWidth <= 768) {
		stripe.style.width = '100%';
		stripe.style.left = '0';
        stripe.style.top = (rect.bottom + window.scrollY - 28) + 'px';
	} else {
        stripe.style.width = rect.right + 'px';
		stripe.style.left = '0';
		if (h3) h3.style.width = rect.width + 'px';
        stripe.style.top = (rect.bottom + window.scrollY - 65) + 'px';
	}
}

updateStripe();
window.addEventListener('resize', updateStripe);