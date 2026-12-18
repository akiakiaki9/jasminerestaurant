export const newYearMenu = {
    title: "Новогоднее меню",
    description:
        "Встретьте Новый год в Jasmine Restaurant! Праздничный банкет, изысканные блюда, напитки, живая музыка и незабываемая шоу-программа.",

    persons: 6,

    packages: [
        {
            id: "standard",
            name: "STANDARD",
            subtitle: "Праздничный банкет на 6 персон",
            prices: {
                withoutAlcohol: 550000,
                withAlcohol: 600000,
            },
            categories: [
                {
                    name: "Салаты",
                    items: [
                        { name: "Салат с ростбифом", description: "Ростбиф, руккола, айсберг, свежие огурцы, свежие помидоры, ореховый соус, вяленые томаты, бальзамический соус.", image: "/images/new-year/1.png" },
                        { name: "Мясной со спаржей", description: "Спаржа, микс салатов, маринованные и свежие огурцы, говяжья вырезка, корейская кимчи, белый кунжут.", image: "/images/new-year/2.png" },
                        { name: "Сельдь под шубой", description: "", image: "/images/placeholder.png" },
                        { name: "Оливье классический", description: "", image: "/images/placeholder.png" },
                        { name: "Грибы по-корейски", description: "Маринованные вешенки, красный лук, разноцветный болгарский перец, зелёный горошек, зелень.", image: "/images/placeholder.png" },
                    ],
                },
                {
                    name: "Холодные закуски",
                    items: [
                        { name: "Сельдь по-домашнему", description: "Отварной картофель, красный лук, бородинские гренки, сельдь в масле, лимон.", image: "/images/new-year/6.png" },
                        { name: "Холодец", description: "", image: "/images/placeholder.png" },
                        { name: "Тарталетки с икрой", description: "", image: "/images/placeholder.png" },
                    ],
                },
                {
                    name: "Горячие закуски",
                    items: [
                        { name: "Чесночные гренки", description: "Гренки из чёрного хлеба с чесноком и тёртым сыром.", image: "/images/new-year/9.png" },
                        { name: "Язык в сливочном соусе", description: "Отварной язык, шампиньоны, сливки, сыр пармезан, сливочное масло.", image: "/images/new-year/10.png" },
                        { name: "Долма по-домашнему", description: "Говядина, рис, виноградные листья, белый соус.", image: "/images/new-year/11.png" },
                    ],
                },
                {
                    name: "Брускетты",
                    items: [
                        { name: "Брускетта с языком", description: "Говяжий язык, пассерованный лук, соус крем-чиз, картофель пай.", image: "/images/placeholder.png" },
                        { name: "Брускетта с грибами", description: "Вешенки, паштет, пармезан.", image: "/images/new-year/13.png" },
                    ],
                },
                {
                    name: "Нарезки",
                    items: [
                        { name: "Мясное ассорти", description: "Казы из конины, язык, куриные казы, буженина «Крокодил», рулет «Арча», помидоры черри.", image: "/images/new-year/14.png" },
                        { name: "Фруктовое ассорти", description: "Яблоко, груша, банан, мандарин, ананас, манго, виноград, киви, апельсин, драгон.", image: "/images/placeholder.png" },
                    ],
                },
                {
                    name: "Первые блюда",
                    selection: { type: "single", label: "На выбор" },
                    items: [
                        { name: "Солянка мясная", description: "Мясные копчёности, оливки, постное мясо.", image: "/images/new-year/16.png" },
                        { name: "Суп с фрикадельками и домашней лапшой", description: "Фрикадельки, говяжий бульон, домашняя лапша, отварной картофель.", image: "/images/new-year/17.png" },
                    ],
                },
                {
                    name: "Вторые блюда",
                    items: [
                        { name: "Мясной сет стандарт", description: "", image: "/images/placeholder.png" },
                    ],
                },
                {
                    name: "Напитки",
                    items: [
                        { name: "Coca-Cola" },
                        { name: "Fanta" },
                        { name: "Сок" },
                        { name: "Чорток без газа" },
                        { name: "Чорток" },
                    ],
                },
                {
                    name: "Алкогольные напитки",
                    selection: { type: "multiple", count: 2, label: "На выбор 2 позиции" },
                    items: [
                        { name: "Водка New Uzbekistan" },
                        { name: "Коньяк Bukhara XO" },
                        { name: "Шампанское «Pamir»" },
                        { name: "Вино Peri" },
                    ],
                },
            ],
        },

        {
            id: "premium",
            name: "PREMIUM",
            subtitle: "Премиальный праздничный банкет на 6 персон",
            prices: {
                withoutAlcohol: 650000,
                withAlcohol: 700000,
            },
            categories: [
                {
                    name: "Салаты",
                    items: [
                        { name: "Мясной со спаржей", description: "Спаржа, микс салатов, маринованные и свежие огурцы, говяжья вырезка, корейская кимчи, белый кунжут.", image: "/images/new-year/2.png" },
                        { name: "Оливье классический", description: "", image: "/images/placeholder.png" },
                        { name: "Сочная курица с апельсином", description: "Курица в кляре, апельсин, шарики моцареллы, микс салатов с рукколой, айсберг, кукуруза, жёлтая морковь.", image: "/images/new-year/19.png" },
                        { name: "Цезарь классический", description: "Куриное мясо, айсберг, помидоры черри, сухарики, сыр пармезан, перепелиные яйца.", image: "/images/new-year/20.png" },
                        { name: "Сельдь под шубой", description: "", image: "/images/placeholder.png" },
                    ],
                },
                {
                    name: "Холодные закуски",
                    items: [
                        { name: "Тарталетки с икрой", description: "", image: "/images/placeholder.png" },
                        { name: "Холодец", description: "", image: "/images/placeholder.png" },
                        { name: "Сельдь по-домашнему", description: "Отварной картофель, красный лук, бородинские гренки, сельдь в масле, лимон.", image: "/images/new-year/6.png" },
                        { name: "Карпаччо из ростбифа", description: "Ростбиф, сыр пармезан, руккола, кедровые орехи, ореховый соус.", image: "/images/new-year/21.png" },
                    ],
                },
                {
                    name: "Горячие закуски",
                    items: [
                        { name: "Чесночные гренки", description: "Гренки из чёрного хлеба с чесноком и тёртым сыром.", image: "/images/new-year/9.png" },
                        { name: "Креветки темпура", description: "Креветки, сыр пармезан, кляр.", image: "/images/new-year/22.png" },
                        { name: "Язык в сливочном соусе", description: "Отварной язык, шампиньоны, сливки, сыр пармезан, сливочное масло.", image: "/images/new-year/10.png" },
                    ],
                },
                {
                    name: "Нарезки",
                    items: [
                        { name: "Мясное ассорти", description: "Казы из конины, язык, куриные казы, буженина «Крокодил», рулет «Арча», помидоры черри.", image: "/images/new-year/14.png" },
                        { name: "Сырное ассорти", description: "Ассорти сыров, мёд, грецкий орех, маслины и оливки.", image: "/images/new-year/23.png" },
                        { name: "Фруктовое ассорти", description: "Яблоко, груша, банан, мандарин, ананас, манго, виноград, киви, апельсин, драгон.", image: "/images/placeholder.png" },
                    ],
                },
                {
                    name: "Брускетты",
                    items: [
                        { name: "Брускетта с ростбифом", description: "Ростбиф, айсберг, ореховый соус, сыр, вяленые томаты.", image: "/images/placeholder.png" },
                        { name: "Брускетта с форелью", description: "Форель, апельсин, огурцы, крем-чиз.", image: "/images/new-year/25.png" },
                        { name: "Брускетта с грибами", description: "Вешенки, паштет, пармезан.", image: "/images/new-year/13.png" },
                    ],
                },
                {
                    name: "Первые блюда",
                    selection: { type: "single", label: "На выбор" },
                    items: [
                        { name: "Солянка мясная", description: "Мясные копчёности, оливки, постное мясо.", image: "/images/new-year/16.png" },
                        { name: "Суп с фрикадельками и домашней лапшой", description: "Фрикадельки, говяжий бульон, домашняя лапша, отварной картофель.", image: "/images/new-year/17.png" },
                    ],
                },
                {
                    name: "Вторые блюда",
                    items: [
                        { name: "Мясной сет премиум", description: "", image: "/images/placeholder.png" },
                    ],
                },
                {
                    name: "Напитки",
                    items: [
                        { name: "Coca-Cola" },
                        { name: "Fanta" },
                        { name: "Сок" },
                        { name: "Чорток без газа" },
                        { name: "Чорток" },
                    ],
                },
                {
                    name: "Алкогольные напитки",
                    selection: { type: "multiple", count: 2, label: "На выбор 2 позиции" },
                    items: [
                        { name: "Водка «Беленькая»" },
                        { name: "Коньяк Tashkent XO" },
                        { name: "Шампанское «Lavetti»" },
                        { name: "Вино Peri" },
                    ],
                },
            ],
        },
    ],

    showProgram: {
        title: "Новогодняя шоу-программа",
        description: "В программе праздничного вечера:",
        items: [
            "Зажигательное танцевальное шоу",
            "DJ-сет",
            "Подарки от Деда Мороза для детей",
            "Живая музыка",
            "Конкурсы",
        ],
    },
};