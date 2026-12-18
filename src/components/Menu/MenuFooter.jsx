import { FaPhoneAlt, FaMapMarkerAlt, FaInstagram } from "react-icons/fa";
import { cacheLife } from "next/cache";
import "./menu-footer.css";

async function getCurrentYear() {
    "use cache";
    cacheLife("max");
    return new Date().getFullYear();
}

export default async function MenuFooter() {
    const year = await getCurrentYear();

    return (
        <footer className="menu-footer">
            <div className="menu-footer__inner">
                <div className="menu-footer__brand">
                    <span className="menu-footer__logo">Jasmine</span>
                    <span className="menu-footer__logo-sub">Premium</span>
                    <p className="menu-footer__tag">Вкусная еда и уютная атмосфера</p>
                </div>

                <div className="menu-footer__col">
                    <h4>Адрес</h4>
                    <p>
                        <FaMapMarkerAlt /> город Бухара, улица Дилкушо, 278
                    </p>
                </div>

                <div className="menu-footer__col">
                    <h4>Контакты</h4>
                    <p>
                        <FaPhoneAlt />{" "}
                        <a href="tel:+998912309000">+998 91 230 90 00</a>
                    </p>
                    <p>
                        <FaInstagram />{" "}
                        <a
                            href="https://www.instagram.com/jasmine_restaurant_buxoro/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            @jasmine_restaurant_buxoro
                        </a>
                    </p>
                </div>
            </div>
            <div className="menu-footer__bottom">
                © {year} Jasmine Premium Restaurant · Бухара
            </div>
        </footer>
    );
}
