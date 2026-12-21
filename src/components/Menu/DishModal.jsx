"use client";

import Image from "next/image";
import { useEffect } from "react";
import { FaTimes } from "react-icons/fa";
import "./dish-modal.css";

function formatPrice(value) {
    return value.toLocaleString("ru-RU").replace(/\u00A0/g, " ");
}

export default function DishModal({ dish, onClose }) {
    useEffect(() => {
        if (!dish) return;
        const onKey = (e) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [dish, onClose]);

    if (!dish) return null;

    const imageSrc = dish.image || "/images/placeholder.png";

    return (
        <div className="dish-modal" onClick={onClose}>
            <div className="dish-modal__sheet" onClick={(e) => e.stopPropagation()}>
                <button
                    type="button"
                    className="dish-modal__close"
                    onClick={onClose}
                    aria-label="Закрыть"
                >
                    <FaTimes />
                </button>

                <div className="dish-modal__image-wrap">
                    <Image
                        src={imageSrc}
                        alt={dish.name}
                        fill
                        sizes="(max-width: 720px) 100vw, 640px"
                        className="dish-modal__image"
                        priority
                        unoptimized
                    />
                </div>

                <div className="dish-modal__body">
                    <p className="dish-modal__cat">{dish.category}</p>
                    <h2 className="dish-modal__name">{dish.name}</h2>

                    {typeof dish.price === "number" && (
                        <p className="dish-modal__price">{formatPrice(dish.price)} сум</p>
                    )}

                    {dish.packageName && (
                        <p className="dish-modal__pkg">Пакет {dish.packageName}</p>
                    )}

                    {dish.description && (
                        <>
                            <h4 className="dish-modal__section-title">Состав</h4>
                            <p className="dish-modal__desc">{dish.description}</p>
                        </>
                    )}

                    {!dish.packageName && (
                        <div className="dish-modal__footer">
                            <span className="dish-modal__note">
                                Цена указана за одну порцию
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}