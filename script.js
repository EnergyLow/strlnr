document.addEventListener("DOMContentLoaded", function() {
    
    const faviconLink = document.getElementById('dynamic-favicon');
    const seasonImages = document.querySelectorAll('.season-img');

    // 1. Функция для применения темы
    function applyTheme(theme) {
        if (theme === 'winter') {
            document.body.classList.remove('summer-theme');
            document.body.classList.add('winter-theme');
            if (faviconLink) faviconLink.href = 'photo/winter_favicon.png';
            
            seasonImages.forEach(img => {
                img.src = img.getAttribute('data-winter');
            });
        } else {
            document.body.classList.remove('winter-theme');
            document.body.classList.add('summer-theme');
            if (faviconLink) faviconLink.href = 'photo/favicon.png';
            
            seasonImages.forEach(img => {
                img.src = img.getAttribute('data-summer');
            });
        }
    }

    // 2. Функция для определения сезона по Москве
    function getAutoTheme() {
        const now = new Date();
        const monthStr = new Intl.DateTimeFormat('ru-RU', { 
            timeZone: 'Europe/Moscow', 
            month: 'numeric' 
        }).format(now);
        const month = parseInt(monthStr, 10);
        
        // Зима: Декабрь (12), Январь (1), Февраль (2)
        return (month === 12 || month === 1 || month === 2) ? 'winter' : 'summer';
    }

    // 3. Инициализация при загрузке (без кнопок, только авто-режим)
    const autoTheme = getAutoTheme();
    applyTheme(autoTheme);

    // === АНИМАЦИЯ ПОЯВЛЕНИЯ БЛОКОВ ПРИ СКРОЛЛЕ ===
    const reveals = document.querySelectorAll(".reveal");

    function revealOnScroll() {
        const windowHeight = window.innerHeight;
        const elementVisible = 100; 

        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add("visible");
            }
        });
    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();
});
