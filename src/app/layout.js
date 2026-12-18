import "./globals.css";

export const metadata = {
  title: "Jasmine Premium Restaurant",
  description: "Вкусная еда и уютная атмосфера. Бухара.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}