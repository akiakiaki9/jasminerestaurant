"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { newYearMenu } from "./menu-data";
import "./menu-carousel.css";

export default function MenuCarousel({ onSelect }) {
  const dishesWithPhoto = useMemo(() => {
    const list = [];
    newYearMenu.packages.forEach((pkg) => {
      pkg.categories.forEach((cat) => {
        cat.items.forEach((item) => {
          if (
            item.image &&
            item.image !== "/images/placeholder.png"
          ) {
            list.push({
              ...item,
              category: cat.name,
              packageName: pkg.name,
            });
          }
        });
      });
    });
    return list;
  }, []);

  const [index, setIndex] = useState(0);
  const total = dishesWithPhoto.length;
  const current = dishesWithPhoto[index];

  if (!total) return null;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section className="mcarousel">
      <div className="mcarousel__track">
        <article
          className="mcarousel__card"
          onClick={() => onSelect(current)}
        >
          <div className="mcarousel__image-wrap">
            <Image
              src={current.image}
              alt={current.name}
              fill
              sizes="(max-width: 720px) 90vw, 520px"
              className="mcarousel__image"
              priority
            />
          </div>

          <button
            type="button"
            className="mcarousel__nav mcarousel__nav--left"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Предыдущее блюдо"
          >
            <FaChevronLeft />
          </button>

          <button
            type="button"
            className="mcarousel__nav mcarousel__nav--right"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Следующее блюдо"
          >
            <FaChevronRight />
          </button>

          <div className="mcarousel__dots" aria-hidden="true">
            {dishesWithPhoto.map((_, i) => (
              <span
                key={i}
                className={`mcarousel__dot ${i === index ? "is-active" : ""}`}
              />
            ))}
          </div>

          <div className="mcarousel__info">
            <span className="mcarousel__cat">{current.category}</span>
            <h3 className="mcarousel__name">{current.name}</h3>
          </div>
        </article>
      </div>
    </section>
  );
}