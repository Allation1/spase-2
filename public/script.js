// script.js - Логіка для кнопок

// 👉 Знаходимо кнопку і вікно за їхніми ID або класами
const resourceBtn = document.querySelector('.btn-1'); // Твоя кнопка "Ресурси"
const resourceWindow = document.querySelector('iframe[src="resources-window.html"]'); // Твоє вікно

// 👉 Спочатку ховаємо вікно (якщо воно ще не сховане через CSS)
if (resourceWindow) {
    resourceWindow.style.display = 'none';
}

// 👉 Додаємо подію натискання на кнопку
if (resourceBtn) {
    resourceBtn.addEventListener('click', () => {
        if (resourceWindow.style.display === 'none') {
            resourceWindow.style.display = 'block'; // Показати
        } else {
            resourceWindow.style.display = 'none';  // Сховати
        }
    });
}