"use client";

import { useState } from "react";
import {
    FaLeaf,
    FaSnowflake,
    FaFire,
    FaBreadSlice,
    FaCheese,
    FaUtensils,
    FaDrumstickBite,
    FaGlassWhiskey,
    FaWineBottle,
} from "react-icons/fa";
import { newYearMenu } from "./menu-data";
import "./category-nav.css";

const CATEGORY_ICONS = {
    "Салаты": FaLeaf,
    "Холодные закуски": FaSnowflake,
    "Горячие закуски": FaFire,
    "Брускетты": FaBreadSlice,
    "Нарезки": FaCheese,
    "Первые блюда": FaUtensils,
    "Вторые блюда": FaDrumstickBite,
    "Напитки": FaGlassWhiskey,
    "Алкогольные напитки": FaWineBottle,
};

export default function CategoryNav() {
    const categories = newYearMenu.packages[0].categories.map((c) => c.name);
    const [active, setActive] = useState(categories[0]);

    const handleClick = (name) => {
        setActive(name);
        const el = document.getElementById(`cat-${name}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <nav className="catnav" aria-label="Категории меню">
            <div className="catnav__inner">
                {categories.map((name) => {
                    const Icon = CATEGORY_ICONS[name] || FaUtensils;
                    const isActive = active === name;
                    return (
                        <button
                            key={name}
                            type="button"
                            className={`catnav__btn ${isActive ? "is-active" : ""}`}
                            onClick={() => handleClick(name)}
                        >
                            <Icon className="catnav__icon" />
                            <span className="catnav__label">{name}</span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
}