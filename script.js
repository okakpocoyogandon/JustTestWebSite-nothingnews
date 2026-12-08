document.addEventListener('DOMContentLoaded', () => {
    // 1. Слайдер большого главного баннера
    const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
    const heroPrevBtn = document.getElementById('hero-prev');
    const heroNextBtn = document.getElementById('hero-next');
    let heroIndex = 0;

    function showHeroSlide(index) {
        if (heroSlides.length === 0) return;
        heroIndex = (index + heroSlides.length) % heroSlides.length;
        heroSlides.forEach((slide, i) => {
            slide.classList.toggle('active', i === heroIndex);
        });
    }

    if (heroPrevBtn && heroNextBtn) {
        heroPrevBtn.addEventListener('click', () => showHeroSlide(heroIndex - 1));
        heroNextBtn.addEventListener('click', () => showHeroSlide(heroIndex + 1));
    }

    // 2. Открытие любой новости во всплывающем окне
    const newsItems = Array.from(document.querySelectorAll('.clickable-news'));
    const modal = document.getElementById('news-modal');
    const modalImg = document.getElementById('modal-img');
    const modalCategory = document.getElementById('modal-category');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');
    const modalPrev = document.getElementById('modal-prev');
    const modalNext = document.getElementById('modal-next');

    let currentNewsIndex = 0;

    function openNews(index) {
        currentNewsIndex = (index + newsItems.length) % newsItems.length;
        const item = newsItems[currentNewsIndex];

        const img = item.querySelector('img');
        const heading = item.querySelector('h1, h2');
        const title = heading ? heading.textContent : (item.dataset.title || 'Новость');
        const fullText = item.dataset.full || '';
        const category = item.dataset.category || 'Новости';

        if (img && img.getAttribute('src')) {
            modalImg.src = img.src;
            modalImg.style.display = 'block';
        } else {
            modalImg.style.display = 'none';
        }

        modalCategory.textContent = category;
        modalCategory.style.display = 'inline-block';
        modalTitle.textContent = title;
        modalBody.textContent = fullText;
        document.querySelector('.modal-nav').style.display = 'flex';

        modal.classList.add('open');
    }

    newsItems.forEach((item, index) => {
        item.addEventListener('click', () => openNews(index));
    });

    modalPrev.addEventListener('click', () => openNews(currentNewsIndex - 1));
    modalNext.addEventListener('click', () => openNews(currentNewsIndex + 1));

    modalClose.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') modal.classList.remove('open');
        if (modal.classList.contains('open')) {
            if (e.key === 'ArrowLeft') openNews(currentNewsIndex - 1);
            if (e.key === 'ArrowRight') openNews(currentNewsIndex + 1);
        }
    });

    // 3. Фильтрация новостей по рубрикам в шапке
    const navLinks = document.querySelectorAll('[data-category]');
    const newsCards = document.querySelectorAll('.news-card');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const selected = link.dataset.category;

            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            if (link.classList.contains('nav-link')) {
                link.classList.add('active');
            }

            newsCards.forEach(card => {
                if (selected === 'all' || card.dataset.category === selected) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 4. Кнопки в подвале
    document.querySelectorAll('.footer-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modalImg.style.display = 'none';
            modalCategory.style.display = 'none';
            document.querySelector('.modal-nav').style.display = 'none';
            modalTitle.textContent = btn.textContent;
            modalBody.textContent = btn.dataset.info;
            modal.classList.add('open');
        });
    });
});
