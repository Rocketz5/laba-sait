const searchInput = document.getElementById('search');
const cards = document.querySelectorAll('.services-preview .card');

searchInput.addEventListener('input', function () {
    const value = searchInput.value.toLowerCase();

    cards.forEach(card => {
        const text = card.textContent.toLowerCase();

        if (text.includes(value)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});

const serviceCards = document.querySelectorAll('.card');

serviceCards.forEach(card => {
    card.addEventListener('click', function () {
        card.classList.toggle('active');
    });
});

function showMessage() {
    console.log('Сайт SynergyDT работает');
}

showMessage();


const images = document.querySelectorAll('.gallery-img');

images.forEach(img => {
    img.addEventListener('click', () => {
        const src = img.src;
        window.open(src, '_blank');
    });
});


const form = document.getElementById('contactForm');

if (form) {
    form.addEventListener('submit', function (e) {

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        const formMessage = document.getElementById('formMessage');

        if (!name || !email || !message) {
            e.preventDefault();
            formMessage.textContent = "Заполните все поля!";
            formMessage.style.color = "red";
            return;
        }

        if (!email.includes('@')) {
            e.preventDefault();
            formMessage.textContent = "Введите корректный email!";
            formMessage.style.color = "red";
            return;
        }

        formMessage.textContent = "Отправка...";
    });
}