import Link from "next/link";
import Image from "next/image";
import { FaInstagram, FaPhoneAlt } from "react-icons/fa";
import "./navbar.css";

export default function Navbar({ static: isStatic = false }) {
    return (
        <header className={`jasmine-navbar ${isStatic ? "jasmine-navbar--static" : ""}`}>
            <div className="jasmine-navbar__inner">
                <Link href="/" className="jasmine-navbar__logo">
                    <Image
                        src="/images/logo.png"
                        alt=""
                        width={48}
                        height={48}
                        className="jasmine-navbar__logo-image"
                    />
                    <span className="jasmine-navbar__wordmark">
                        <span className="jasmine-navbar__logo-main">Jasmine</span>
                        <span className="jasmine-navbar__logo-sub">Premium</span>
                    </span>
                </Link>

                <div className="jasmine-navbar__actions">
                    <a href="tel:+998912309000" className="jasmine-navbar__action" aria-label="Позвонить в ресторан">
                        <FaPhoneAlt />
                    </a>
                    <a
                        href="https://www.instagram.com/jasmine_restaurant_buxoro/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="jasmine-navbar__action"
                        aria-label="Instagram Jasmine Restaurant"
                    >
                        <FaInstagram />
                    </a>
                </div>
            </div>
        </header>
    );
}