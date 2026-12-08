const langBtn = document.createElement('button');
langBtn.className = 'button main rounded';
langBtn.style.position = 'fixed';
langBtn.style.top = '20px';
langBtn.style.right = '20px';
langBtn.style.zIndex = '1000';
langBtn.style.padding = '10px 15px';
langBtn.style.cursor = 'pointer';
langBtn.textContent = 'EN';
document.body.appendChild(langBtn);
    const translations = {
        ru: {
            siteTitle: "NothingNews",
            nav: ["Все", "Мир", "Политика", "Экономика", "Бизнес"],
            prevBtn: "← Назад",
            nextBtn: "Вперёд →",
            modalPrev: "← Предыдущая новость",
            modalNext: "Следующая новость →",
            defaultCategory: "Новости",
            heroes: [
                {
                    title: "Байден назвал причину ухудшения отношений США и России",
                    category: "Политика",
                    full: "Полный текст статьи: Джо Байден выступил с заявлением о ключевых факторах, повлиявших на двусторонние отношения между Вашингтоном и Москвой в последние годы."
                },
                {
                    title: "В правительстве представили новый план развития экономики на ближайшие годы",
                    category: "Экономика",
                    full: "Полный текст второй главной новости: Правительство обсудило новые меры поддержки экономики и ключевые макроэкономические показатели."
                },
                {
                    title: "Лидеры стран провели переговоры по вопросам глобальной безопасности",
                    category: "Мир",
                    full: "Полный текст третьей главной новости: Международный саммит завершился подписанием ряда важных соглашений."
                }
            ],
            news: [
                {
                    title: "В правительстве РФ оценят ущерб Крымскому мосту после атаки ВСУ",
                    desc: "В правительстве РФ оценят ущерб Крымскому мосту после атаки ВСУ",
                    category: "Экономика",
                    full: "Правительственная комиссия приступила к подсчёту точной суммы ущерба и сроков восстановительных работ на транспортном переходе."
                },
                {
                    title: "Сергей Собянин осмотрел строительство здания Таганского и Лефортовского районных судов",
                    desc: "Для сотрудников и посетителей там создадут необходимые условия.",
                    category: "Бизнес",
                    full: "Мэр Москвы осмотрел ход строительства нового судебного комплекса. В здании предусмотрены современные залы заседаний и удобные зоны ожидания."
                },
                {
                    title: "В правительстве РФ оценят ущерб Крымскому мосту после атаки ВСУ",
                    desc: "В правительстве РФ оценят ущерб Крымскому мосту после атаки ВСУ",
                    category: "Мир",
                    full: "Специалисты профильных ведомств представили предварительный отчёт о состоянии конструкций и движении транспорта."
                }
            ],
            bottomCards: [
                { title: "Новость дня 1", full: "Подробный текст первой карточки из нижней ленты." },
                { title: "Новость дня 2", full: "Подробный текст второй карточки из нижней ленты." },
                { title: "Новость дня 3", full: "Подробный текст третьей карточки из нижней ленты." },
                { title: "Новость дня 4", full: "Подробный текст четвёртой карточки из нижней ленты." }
            ],
            footerLinks: [
                { text: "Соцсети", info: "Наши соцсети: Telegram, VK, Дзен" },
                { text: "Реклама", info: "По вопросам рекламы: ads@nothingnews.ru" },
                { text: "Обратная связь", info: "Напишите в редакцию: info@nothingnews.ru" },
                { text: "Сообщить об ошибке", info: "Выделите текст и нажмите Ctrl+Enter, чтобы сообщить об ошибке." }
            ]
        },
        en: {
            siteTitle: "NothingNews",
            nav: ["All", "World", "Politics", "Economy", "Business"],
            prevBtn: "← Prev",
            nextBtn: "Next →",
            modalPrev: "← Previous news",
            modalNext: "Next news →",
            defaultCategory: "News",
            heroes: [
                {
                    title: "Biden named the reason for the deterioration of US-Russia relations",
                    category: "Politics",
                    full: "Full article: Joe Biden made a statement regarding the key factors that have influenced bilateral relations between Washington and Moscow in recent years."
                },
                {
                    title: "The government presented a new economic development plan for the coming years",
                    category: "Economy",
                    full: "Full text of the second top story: The government discussed new economic support measures and key macroeconomic indicators."
                },
                {
                    title: "World leaders held talks on global security issues",
                    category: "World",
                    full: "Full text of the third top story: The international summit concluded with the signing of several important agreements."
                }
            ],
            news: [
                {
                    title: "Russian government to assess damage to the Crimean Bridge after AFU attack",
                    desc: "Russian government to assess damage to the Crimean Bridge after AFU attack",
                    category: "Economy",
                    full: "A government commission has begun calculating the exact amount of damage and the timeline for restoration work on the transport crossing."
                },
                {
                    title: "Sergey Sobyanin inspected the construction of the Tagansky and Lefortovsky district courts building",
                    desc: "Necessary conditions will be created there for employees and visitors.",
                    category: "Business",
                    full: "The Mayor of Moscow inspected the construction progress of the new courthouse complex, featuring modern courtrooms and comfortable waiting areas."
                },
                {
                    title: "Russian government to assess damage to the Crimean Bridge after AFU attack",
                    desc: "Russian government to assess damage to the Crimean Bridge after AFU attack",
                    category: "World",
                    full: "Specialists from relevant agencies presented a preliminary report on the condition of the structures and traffic flow."
                }
            ],
            bottomCards: [
                { title: "Story of the day 1", full: "Detailed text of the first card from the bottom feed." },
                { title: "Story of the day 2", full: "Detailed text of the second card from the bottom feed." },
                { title: "Story of the day 3", full: "Detailed text of the third card from the bottom feed." },
                { title: "Story of the day 4", full: "Detailed text of the fourth card from the bottom feed." }
            ],
            footerLinks: [
                { text: "Socials", info: "Our social networks: Telegram, VK, Dzen" },
                { text: "Advertising", info: "For advertising inquiries: ads@nothingnews.ru" },
                { text: "Feedback", info: "Contact the editorial office: info@nothingnews.ru" },
                { text: "Report an error", info: "Select text and press Ctrl+Enter to report a typo." }
            ]
        }
    };

let currentLang = 'ru';

langBtn.onclick = function() {
    currentLang = (currentLang === 'ru') ? 'en' : 'ru';
    const t = translations[currentLang];
    document.title = t.siteTitle;

    document.querySelectorAll('.nav .nav-link').forEach((link, i) => {
        if (t.nav[i]) link.textContent = t.nav[i];
    });

    const heroPrev = document.getElementById('hero-prev');
    const heroNext = document.getElementById('hero-next');
    const modalPrev = document.getElementById('modal-prev');
    const modalNext = document.getElementById('modal-next');
    if (heroPrev) heroPrev.textContent = t.prevBtn;
    if (heroNext) heroNext.textContent = t.nextBtn;
    if (modalPrev) modalPrev.textContent = t.modalPrev;
    if (modalNext) modalNext.textContent = t.modalNext;

    document.querySelectorAll('.hero-slide').forEach((slide, i) => {
        if (t.heroes[i]) {
            const h1 = slide.querySelector('h1');
            if (h1) h1.textContent = t.heroes[i].title;
            slide.dataset.full = t.heroes[i].full;
            slide.dataset.translatedCategory = t.heroes[i].category;
        }
    });

    document.querySelectorAll('.news-card').forEach((card, i) => {
        if (t.news[i]) {
            const h2 = card.querySelector('h2');
            const p = card.querySelector('p');
            if (h2) h2.textContent = t.news[i].title;
            if (p) p.textContent = t.news[i].desc;
            card.dataset.full = t.news[i].full;
            card.dataset.translatedCategory = t.news[i].category;
        }
    });

    document.querySelectorAll('.bottom-grid .grid-item').forEach((item, i) => {
        if (t.bottomCards[i]) {
            item.dataset.title = t.bottomCards[i].title;
            item.dataset.full = t.bottomCards[i].full;
            item.dataset.translatedCategory = t.defaultCategory;
        }
    });
}
