import { newYearMenu } from "@/components/Menu/menu-data";
import MenuFooter from "@/components/Menu/MenuFooter";
import MenuHero from "@/components/Menu/MenuHero";
import MenuExperience from "@/components/Menu/MenuExperience";
import Navbar from "@/components/Navbar/Navbar";

export const metadata = {
    title: "Новогоднее меню — Jasmine Premium Restaurant",
    description: newYearMenu.description,
};

export default function NewYearMenuPage() {
    return (
        <>
            <Navbar />
            <main className="menu-page">
                <MenuHero />
                <MenuExperience />
            </main>
            <MenuFooter />
        </>
    );
}