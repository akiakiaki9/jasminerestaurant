"use client";

import Image from "next/image";
import "./tariff-card.css";

function formatPrice(value) {
    return value.toLocaleString("ru-RU").replace(/\u00A0/g, " ");
}

export default function TariffCard({ pkg, onDishSelect, imageFallback = "/images/placeholder.png" }) {
    const isGold = pkg.id === "premium";

    return (
        <section
            id={pkg.id}
            className={`tariff ${isGold ? "tariff--gold" : "tariff--emerald"}`}
        >
            <div className="tariff__head">
                <div className="tariff__intro">
                    <p className="tariff__eyebrow">Новогодний пакет</p>
                    <h2 className="tariff__name">{pkg.name}</h2>
                    <p className="tariff__persons">{pkg.subtitle}</p>
                </div>

                <div className="tariff__prices">
                    <div className="tariff__price-row">
                        <span className="tariff__price-label">Без алкоголя</span>
                        <span className="tariff__price-value">
                            {formatPrice(pkg.prices.withoutAlcohol)}
                            <small> сум</small>
                        </span>
                        <span className="tariff__price-per">за 1 человека</span>
                    </div>
                    <div className="tariff__price-row tariff__price-row--accent">
                        <span className="tariff__price-label">С алкоголем</span>
                        <span className="tariff__price-value">
                            {formatPrice(pkg.prices.withAlcohol)}
                            <small> сум</small>
                        </span>
                        <span className="tariff__price-per">за 1 человека</span>
                    </div>
                </div>
            </div>

            <div className="tariff__categories">
                {pkg.categories.map((cat) => {
                    const isDrinks = cat.name === "Напитки" || cat.name === "Алкогольные напитки";

                    return (
                        <div
                            id={`cat-${cat.name}`}
                            className="tariff-cat"
                            key={cat.name}
                        >
                            <div className="tariff-cat__head">
                                <h3 className="tariff-cat__title">{cat.name}</h3>
                                <span className="tariff-cat__rule" />
                                {cat.selection?.label && (
                                    <span className="tariff-cat__note">{cat.selection.label}</span>
                                )}
                            </div>

                            <div
                                className={`tariff-cat__list ${isDrinks ? "tariff-cat__list--compact" : ""
                                    }`}
                            >
                                {cat.items.map((item) => {
                                    const hasImage = Boolean(item.image);
                                    return (
                                        <article
                                            className={`tariff-cat__item ${isDrinks ? "tariff-cat__item--compact" : ""
                                                } ${hasImage ? "is-clickable" : ""}`}
                                            key={item.name}
                                            onClick={() =>
                                                hasImage &&
                                                onDishSelect?.({
                                                    ...item,
                                                    category: cat.name,
                                                    packageName: pkg.name,
                                                })
                                            }
                                        >
                                            {!isDrinks && (
                                                <div className="tariff-cat__image-wrap">
                                                    <Image
                                                        src={hasImage ? item.image : imageFallback}
                                                        alt={item.name}
                                                        fill
                                                        sizes="(max-width: 720px) 44vw, 220px"
                                                        className="tariff-cat__image"
                                                    />
                                                </div>
                                            )}
                                            <div className="tariff-cat__body">
                                                <h4 className="tariff-cat__dish">{item.name}</h4>
                                                {item.description && (
                                                    <p className="tariff-cat__desc">{item.description}</p>
                                                )}
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}