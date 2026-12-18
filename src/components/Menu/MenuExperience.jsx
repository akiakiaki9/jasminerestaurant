"use client";

import { useState } from "react";
import { newYearMenu } from "./menu-data";
import MenuCarousel from "./MenuCarousel";
import DishModal from "./DishModal";
import CategoryNav from "./CategoryNav";
import TariffCard from "./TariffCard";

export default function MenuExperience() {
    const [selectedDish, setSelectedDish] = useState(null);

    return (
        <>
            <MenuCarousel onSelect={setSelectedDish} />

            <div className="menu-tariffs">
                {newYearMenu.packages.map((pkg) => (
                    <TariffCard
                        key={pkg.id}
                        pkg={pkg}
                        onDishSelect={setSelectedDish}
                    />
                ))}
            </div>

            <CategoryNav />
            <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
        </>
    );
}