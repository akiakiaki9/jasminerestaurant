import Navbar from "@/components/Navbar/Navbar";
import MenuFooter from "@/components/Menu/MenuFooter";
import RegularMenu from "@/components/Menu/RegularMenu";
import { menu } from "@/components/Menu/menu-data";

export const metadata = {
  title: "Меню — Jasmine Premium Restaurant",
  description:
    "Полное меню ресторана Jasmine Premium: салаты, первые и горячие блюда, паста, нарезки, национальные блюда и напитки.",
};

export default function MenuPage() {
  return (
    <>
      <Navbar static />
      <main className="menu-page">
        <RegularMenu items={menu} />
      </main>
      <MenuFooter />
    </>
  );
}