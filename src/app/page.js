import Image from "next/image";
import Link from "next/link";
import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaInstagram,
  FaArrowRight,
  FaUsers,
  FaBuilding,
} from "react-icons/fa";
import Navbar from "@/components/Navbar/Navbar";
import MenuFooter from "@/components/Menu/MenuFooter";
import "./home.css";

const gallery = [
  "/images/gallery/1.jpg",
  "/images/gallery/2.jpg",
  "/images/gallery/3.jpg",
  "/images/gallery/4.jpg",
  "/images/gallery/5.jpg",
  "/images/gallery/6.jpg",
  "/images/gallery/7.jpg",
];

const halls = [
  {
    floor: "2 этаж",
    title: "Банкетный зал",
    capacity: "до 130 человек",
    desc: "Просторный зал для свадеб, корпоративов и больших праздников.",
  },
  {
    floor: "1 этаж",
    title: "Основной зал",
    capacity: "до 50 человек",
    desc: "Уютный зал для семейных ужинов и встреч с друзьями.",
  },
  {
    floor: "Подвал",
    title: "Кабины",
    capacity: "до 45 человек",
    desc: "Отдельные кабины для приватных встреч и закрытых мероприятий.",
  },
];

export default function HomePage() {
  return (
    <>
      <Navbar static />
      <main className="home">
        {/* Hero */}
        <section className="home-hero">
          <p className="home-hero__eyebrow">Jasmine Premium · Бухара</p>
          <h1 className="home-hero__title">
            Вкусная еда и <span>уютная атмосфера</span>
          </h1>
          <p className="home-hero__subtitle">
            Ресторан национальной и европейской кухни в самом сердце Бухары.
            Живая музыка, банкеты, семейные вечера и праздничные программы.
          </p>
          <div className="home-hero__cta">
            <Link href="/menu" className="home-btn home-btn--emerald">
              Полное меню <FaArrowRight />
            </Link>
            <Link href="/menu/newyear" className="home-btn home-btn--gold">
              Новогоднее меню <FaArrowRight />
            </Link>
          </div>
        </section>

        {/* Галерея */}
        <section className="home-gallery">
          <div className="home-section-head">
            <h2 className="home-section-title">Атмосфера ресторана</h2>
            <p className="home-section-sub">
              Интерьер, залы и блюда Jasmine Premium.
            </p>
          </div>

          <div className="home-gallery__mosaic">
            {gallery.map((src, i) => (
              <figure
                className={`home-gallery__item home-gallery__item--${i + 1}`}
                key={src}
              >
                <Image
                  src={src}
                  alt={`Jasmine Restaurant ${i + 1}`}
                  fill
                  sizes="(max-width: 720px) 50vw, 33vw"
                  className="home-gallery__image"
                  loading="lazy"
                />
              </figure>
            ))}
          </div>
        </section>

        {/* Залы */}
        <section className="home-halls">
          <div className="home-section-head">
            <h2 className="home-section-title">Залы и вместимость</h2>
            <p className="home-section-sub">
              Три уровня ресторана для мероприятий любого масштаба.
            </p>
          </div>

          <div className="home-halls__grid">
            {halls.map((hall) => (
              <article className="hall-card" key={hall.floor}>
                <div className="hall-card__top">
                  <FaBuilding />
                  <span>{hall.floor}</span>
                </div>
                <h3 className="hall-card__title">{hall.title}</h3>
                <p className="hall-card__capacity">
                  <FaUsers /> {hall.capacity}
                </p>
                <p className="hall-card__desc">{hall.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Контакты + карта */}
        <section className="home-contacts">
          <div className="home-section-head">
            <h2 className="home-section-title">Контакты и локация</h2>
            <p className="home-section-sub">
              Бухара, улица Дилкушо, 278 — ждём вас в гости.
            </p>
          </div>

          <div className="home-contacts__grid">
            <div className="home-contacts__info">
              <div className="home-contact-row">
                <FaMapMarkerAlt />
                <div>
                  <h3>Адрес</h3>
                  <p>город Бухара, улица Дилкушо, 278</p>
                </div>
              </div>

              <div className="home-contact-row">
                <FaPhoneAlt />
                <div>
                  <h3>Телефон</h3>
                  <p>
                    <a href="tel:+998912309000">+998 91 230 90 00</a>
                  </p>
                </div>
              </div>

              <div className="home-contact-row">
                <FaInstagram />
                <div>
                  <h3>Instagram</h3>
                  <p>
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

              <a
                href="https://maps.app.goo.gl/nkF3mie6TeoxY1Ut8"
                target="_blank"
                rel="noopener noreferrer"
                className="home-map-link"
              >
                Открыть в Google Maps <FaArrowRight />
              </a>
            </div>

            <div className="home-map">
              <iframe
                title="JASMINE RESTAURANT на карте"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3065.7494341056336!2d64.4425851757949!3d39.79017817154728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f500f0004b82611%3A0x61784581d0acffa3!2sJASMINE%20RESTAURANT!5e0!3m2!1sru!2s!4v1797863313856!5m2!1sru!2s"
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </section>
      </main>
      <MenuFooter />
    </>
  );
}