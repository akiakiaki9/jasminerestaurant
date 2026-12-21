"use client";

import { useState } from "react";
import { newYearMenu } from "./menu-data";
import MenuCarousel from "./MenuCarousel";
import DishModal from "./DishModal";
import TariffCard from "./TariffCard";

export default function MenuExperience() {
    const [selectedDish, setSelectedDish] = useState(null);

    return (
        <>
            <MenuCarousel onSelect={setSelectedDish} />
            <div className="menu-tariffs">
                {newYearMenu.packages.map((pkg) => (
                    <TariffCard key={pkg.id} pkg={pkg} onDishSelect={setSelectedDish} />
                ))}
            </div>
            <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
        </>
    );
}