document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('loaded');

    // Плавный переход по вкладкам
    const links = document.querySelectorAll('a[href]');
    links.forEach(link => {
        if (link.hostname === window.location.hostname) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = link.href;
                document.body.classList.remove('loaded');
                setTimeout(() => {
                    window.location.href = target;
                }, 300);
            });
        }
    });

    // Генерация легких розовых сердечек на фоне
    const container = document.getElementById('particles-container');
    if (container) {
        const symbols = ['♥', '♡', '✦'];
        for (let i = 0; i < 20; i++) {
            const el = document.createElement('div');
            el.classList.add('heart-particle');
            el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            el.style.fontSize = `${Math.random() * 16 + 12}px`;
            el.style.left = `${Math.random() * 100}vw`;
            el.style.animationDuration = `${Math.random() * 7 + 6}s`;
            el.style.animationDelay = `${Math.random() * 4}s`;
            container.appendChild(el);
        }
    }

    // Появление карточек
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('visible');
        }, 120 * (index + 1));
    });

    // Открытие письма при нажатии на конверт
    const envelopeClosed = document.getElementById('envelope-closed');
    const letterOpen = document.getElementById('letter-open');

    if (envelopeClosed && letterOpen) {
        envelopeClosed.addEventListener('click', () => {
            envelopeClosed.style.display = 'none';
            letterOpen.style.display = 'block';
        });
    }
});
