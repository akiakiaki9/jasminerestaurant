"use client";

import { FaArrowRight } from "react-icons/fa";
import { newYearMenu } from "./menu-data";
import "./menu-hero.css";

export default function MenuHero() {
    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    return (
        <section className="menu-hero">
            <div className="menu-hero__inner">
                <p className="menu-hero__eyebrow">Jasmine Premium · Бухара</p>
                <h1 className="menu-hero__title">
                    Новогоднее <span>меню</span>
                </h1>
                <p className="menu-hero__subtitle">{newYearMenu.description}</p>
                <p className="menu-hero__meta">
                    Пакеты на {newYearMenu.persons} персон · стоимость за одного человека
                </p>

                <div className="menu-hero__cta">
                    <button
                        type="button"
                        className="menu-hero__btn menu-hero__btn--emerald"
                        onClick={() => scrollTo("standard")}
                    >
                        STANDARD <FaArrowRight />
                    </button>
                    <button
                        type="button"
                        className="menu-hero__btn menu-hero__btn--gold"
                        onClick={() => scrollTo("premium")}
                    >
                        PREMIUM <FaArrowRight />
                    </button>
                </div>
            </div>
        </section>
    );
}