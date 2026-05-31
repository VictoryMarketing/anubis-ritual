document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Инициализация библиотеки анимации AOS (Animate On Scroll)
    // Она автоматически находит дата-атрибуты в HTML и запускает эффекты при прокрутке
    AOS.init({
        duration: 800, // Длительность анимации в миллисекундах
        easing: 'ease-in-out', // Тип сглаживания
        once: true, // Анимация проигрывается только один раз при первом скролле
        mirror: false
    });
    
    // 2. Логика плавающего прозрачного навбара
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Обработка отправки формы конверсии (Formspree интеграция)
    const form = document.getElementById('callbackForm');
    const successMessage = document.getElementById('formSuccess');

    form.addEventListener('submit', async (e) => {
        // Проверяем, заменена ли дефолтная ссылка Formspree
        if (form.getAttribute('action').includes('YOUR_CODE_HERE')) {
            e.preventDefault();
            alert('Пожалуйста, замените YOUR_CODE_HERE на ваш реальный токен из Formspree в файле index.html (строка 155), чтобы форма заработала!');
            return;
        }

        // Если все ок, даем форме отправиться на Formspree через стандартный POST,
        // либо перехватываем AJAX-запрос для красивого бесшовного скрытия:
        e.preventDefault();
        
        const data = new FormData(form);
        
        try {
            const response = await fetch(form.action, {
                method: form.method,
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                form.classList.add('hidden');
                successMessage.classList.remove('hidden');
                form.reset();
            } else {
                alert('Произошла ошибка при отправке. Пожалуйста, свяжитесь с нами по телефону.');
            }
        } catch (error) {
            alert('Ошибка сети. Пожалуйста, проверьте интернет-соединение.');
        }
    });
});
