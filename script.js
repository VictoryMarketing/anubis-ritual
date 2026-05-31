document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Логика плавающего навбара
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        // Если прокрутили больше чем на 50px, добавляем класс с темным фоном
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Обработка отправки формы (Имитация конверсии)
    const form = document.getElementById('callbackForm');
    const successMessage = document.getElementById('formSuccess');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Предотвращаем перезагрузку страницы

        // Собираем данные формы
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const message = document.getElementById('message').value;

        // Здесь в будущем будет AJAX/Fetch запрос к вашему серверу или Telegram-боту
        console.log('Заявка отправлена:', { name, phone, message });

        // Эффект успешной отправки на клиенте
        form.classList.add('hidden');
        successMessage.classList.remove('hidden');
    });
});