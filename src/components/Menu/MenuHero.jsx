import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { newYearMenu } from "./menu-data";
import "./menu-hero.css";

export default function MenuHero() {
    return (
        <section className="menu-hero">
            <div className="menu-hero__inner">
                <p className="menu-hero__eyebrow">Jasmine Premium · Бухара</p>
                <h1 className="menu-hero__title">
                    Новогоднее <span>меню</span>
                </h1>
                <p className="menu-hero__subtitle">
                    {newYearMenu.description}
                </p>
                <p className="menu-hero__meta">
                    Пакеты на {newYearMenu.persons} персон · стоимость за одного человека
                </p>

                <div className="menu-hero__cta">
                    <Link href="#standard" className="menu-hero__btn menu-hero__btn--emerald">
                        STANDARD <FaArrowRight />
                    </Link>
                    <Link href="#premium" className="menu-hero__btn menu-hero__btn--gold">
                        PREMIUM <FaArrowRight />
                    </Link>
                </div>
            </div>
        </section>
    );
}