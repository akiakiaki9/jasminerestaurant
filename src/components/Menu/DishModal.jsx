"use client";

import Image from "next/image";
import { useEffect } from "react";
import { FaTimes } from "react-icons/fa";
import "./dish-modal.css";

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

    return (
        <div className="dish-modal" onClick={onClose}>
            <div
                className="dish-modal__sheet"
                onClick={(e) => e.stopPropagation()}
            >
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
                        src={dish.image}
                        alt={dish.name}
                        fill
                        sizes="(max-width: 720px) 100vw, 640px"
                        className="dish-modal__image"
                    />
                </div>

                <div className="dish-modal__body">
                    <p className="dish-modal__cat">{dish.category}</p>
                    <h2 className="dish-modal__name">{dish.name}</h2>
                    {dish.packageName && (
                        <p className="dish-modal__pkg">Пакет {dish.packageName}</p>
                    )}

                    {dish.description && (
                        <>
                            <h4 className="dish-modal__section-title">Состав</h4>
                            <p className="dish-modal__desc">{dish.description}</p>
                        </>
                    )}

                    <div className="dish-modal__footer">
                        <span className="dish-modal__note">
                            Стоимость входит в новогодний пакет · на 6 персон
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}