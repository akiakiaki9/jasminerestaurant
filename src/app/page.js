import { newYearMenu } from "@/components/Menu/menu-data";
import MenuFooter from "@/components/Menu/MenuFooter";
import MenuHero from "@/components/Menu/MenuHero";
import ShowProgram from "@/components/Menu/ShowProgram";
import TariffCard from "@/components/Menu/TariffCard";
import Navbar from "@/components/Navbar/Navbar";

export const metadata = {
  title: "Новогоднее меню — Jasmine Premium Restaurant",
  description:
    "Новогодние пакеты STANDARD и PREMIUM на 6 персон. Стоимость за одного человека. Бухара, улица Дилкушо, 278.",
};

export default function MenuPage() {
  return (
    <>
      <Navbar />
      <main>
        <MenuHero />
        <div className="menu-tariffs">
          {newYearMenu.packages.map((pkg) => (
            <TariffCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
        <ShowProgram />
      </main>
      <MenuFooter />
    </>
  );
}