"use client";

import { useMemo, useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { FaSearch, FaPlus, FaMinus, FaTrashAlt, FaReceipt } from "react-icons/fa";
import DishModal from "./DishModal";
import "./regular-menu.css";

function formatPrice(value) {
    return value.toLocaleString("ru-RU").replace(/\u00A0/g, " ");
}

export default function RegularMenu({ items }) {
    const categories = useMemo(() => {
        const set = new Set(items.map((i) => i.category));
        return ["Все", ...Array.from(set)];
    }, [items]);

    const [activeCategory, setActiveCategory] = useState("Все");
    const [query, setQuery] = useState("");
    const [selectedDish, setSelectedDish] = useState(null);
    const [cart, setCart] = useState([]);
    const [cartOpen, setCartOpen] = useState(false);

    const catsRef = useRef(null);
    const sectionRefs = useRef({});

    // фильтрация
    const filtered = useMemo(() => {
        return items.filter((item) => {
            const matchCat =
                activeCategory === "Все" || item.category === activeCategory;
            const matchQuery =
                !query ||
                item.name.toLowerCase().includes(query.toLowerCase()) ||
                (item.description || "").toLowerCase().includes(query.toLowerCase());
            return matchCat && matchQuery;
        });
    }, [items, activeCategory, query]);

    const grouped = useMemo(() => {
        const map = new Map();
        filtered.forEach((item) => {
            if (!map.has(item.category)) map.set(item.category, []);
            map.get(item.category).push(item);
        });
        return Array.from(map.entries());
    }, [filtered]);

    // Автоскролл активной категории в горизонтальной панели
    const scrollActiveCategoryIntoView = useCallback((cat) => {
        const container = catsRef.current;
        if (!container) return;
        const activeBtn = container.querySelector(`[data-cat="${cat}"]`);
        if (!activeBtn) return;
        const containerRect = container.getBoundingClientRect();
        const btnRect = activeBtn.getBoundingClientRect();
        if (
            btnRect.left < containerRect.left ||
            btnRect.right > containerRect.right
        ) {
            activeBtn.scrollIntoView({
                behavior: "smooth",
                inline: "center",
                block: "nearest",
            });
        }
    }, []);

    // Отслеживание активной секции при скролле
    useEffect(() => {
        if (activeCategory !== "Все") return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const cat = entry.target.getAttribute("data-category");
                        if (cat) {
                            setActiveCategory(cat);
                            scrollActiveCategoryIntoView(cat);
                        }
                    }
                });
            },
            { rootMargin: "-120px 0px -70% 0px", threshold: 0 }
        );

        Object.values(sectionRefs.current).forEach((el) => {
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, [grouped, activeCategory, scrollActiveCategoryIntoView]);

    // при клике по категории — плавный скролл к секции
    const handleCategoryClick = (cat) => {
        setActiveCategory(cat);
        if (cat === "Все") {
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }
        const el = sectionRefs.current[cat];
        if (el) {
            const y = el.getBoundingClientRect().top + window.scrollY - 90;
            window.scrollTo({ top: y, behavior: "smooth" });
        }
    };

    // корзина
    const addToCart = (item) => {
        setCart((prev) => {
            const existing = prev.find((c) => c.id === item.id);
            if (existing) {
                return prev.map((c) =>
                    c.id === item.id ? { ...c, qty: c.qty + 1 } : c
                );
            }
            return [...prev, { ...item, qty: 1 }];
        });
    };

    const updateQty = (id, delta) => {
        setCart((prev) =>
            prev
                .map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c))
                .filter((c) => c.qty > 0)
        );
    };

    const removeFromCart = (id) => {
        setCart((prev) => prev.filter((c) => c.id !== id));
    };

    const cartCount = cart.reduce((sum, c) => sum + c.qty, 0);
    const cartTotal = cart.reduce((sum, c) => sum + c.qty * c.price, 0);

    

    return (
        <div className="regmenu">
            <div className="regmenu__head">
                <p className="regmenu__eyebrow">Jasmine Premium · Бухара</p>
                <h1 className="regmenu__title">Меню</h1>
                <p className="regmenu__subtitle">
                    Национальные и европейские блюда на одном столе.
                </p>
            </div>

            <div className="regmenu__search">
                <FaSearch />
                <input
                    type="text"
                    placeholder="Поиск блюда..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            </div>

            <div className="regmenu__cats-wrap">
                <div className="regmenu__cats" ref={catsRef}>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            data-cat={cat}
                            type="button"
                            className={`regmenu__cat ${activeCategory === cat ? "is-active" : ""}`}
                            onClick={() => handleCategoryClick(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {grouped.map(([category, list]) => (
                <section
                    className="regmenu__section"
                    key={category}
                    data-category={category}
                    ref={(el) => (sectionRefs.current[category] = el)}
                >
                    <h2 className="regmenu__section-title">{category}</h2>
                    <div className="regmenu__grid">
                        {list.map((item) => (
                            <article
                                className="regmenu__card"
                                key={item.id}
                                onClick={() => setSelectedDish(item)}
                            >
                                <button
                                    type="button"
                                    className="regmenu__add"
                                    aria-label="Добавить в чек"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        addToCart(item);
                                    }}
                                >
                                    <FaPlus />
                                </button>
                                <div className="regmenu__image-wrap">
                                    <Image
                                        src={item.image || "/images/placeholder.png"}
                                        alt={item.name}
                                        fill
                                        sizes="(max-width: 720px) 44vw, 220px"
                                        className="regmenu__image"
                                        unoptimized
                                    />
                                </div>
                                <div className="regmenu__body">
                                    <h3 className="regmenu__name">{item.name}</h3>
                                    <p className="regmenu__price">{formatPrice(item.price)} сум</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            ))}

            {cartCount > 0 && (
                <button
                    type="button"
                    className="regmenu__cart-fab"
                    onClick={() => setCartOpen(true)}
                >
                    <FaReceipt />
                    <span>Чек</span>
                    <span className="regmenu__cart-badge">{cartCount}</span>
                </button>
            )}

            <DishModal
                dish={
                    selectedDish
                        ? {
                            name: selectedDish.name,
                            description: selectedDish.description,
                            image: selectedDish.image,
                            category: selectedDish.category,
                            price: selectedDish.price,
                        }
                        : null
                }
                onClose={() => setSelectedDish(null)}
            />

            {cartOpen && (
                <div className="receipt-modal" onClick={() => setCartOpen(false)}>
                    <div
                        className="receipt-modal__sheet"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="receipt-modal__close"
                            onClick={() => setCartOpen(false)}
                            aria-label="Закрыть чек"
                        >
                            ✕
                        </button>

                        <h2 className="receipt-modal__title">Чек</h2>

                        <div className="receipt-modal__list">
                            {cart.map((c) => (
                                <div className="receipt-item" key={c.id}>
                                    <div className="receipt-item__info">
                                        <span className="receipt-item__name">{c.name}</span>
                                        <span className="receipt-item__price">
                                            {formatPrice(c.price)} сум × {c.qty}
                                        </span>
                                    </div>

                                    <div className="receipt-item__controls">
                                        <button
                                            type="button"
                                            onClick={() => updateQty(c.id, -1)}
                                            aria-label="Уменьшить"
                                        >
                                            <FaMinus />
                                        </button>
                                        <span>{c.qty}</span>
                                        <button
                                            type="button"
                                            onClick={() => updateQty(c.id, 1)}
                                            aria-label="Увеличить"
                                        >
                                            <FaPlus />
                                        </button>
                                        <button
                                            type="button"
                                            className="receipt-item__remove"
                                            onClick={() => removeFromCart(c.id)}
                                            aria-label="Удалить"
                                        >
                                            <FaTrashAlt />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="receipt-modal__total">
                            <span>Итого</span>
                            <span>{formatPrice(cartTotal)} сум</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}