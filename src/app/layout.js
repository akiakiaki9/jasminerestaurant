
import "./globals.css";

const siteUrl = "https://www.jasminerestaurant.uz";

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${siteUrl}/#restaurant`,
  name: "Jasmine Premium Restaurant",
  alternateName: "Jasmine Restaurant",
  url: siteUrl,
  image: `${siteUrl}/og-image.jpg`,
  description:
    "Jasmine Premium Restaurant — ресторан в Бухаре с разнообразным меню, блюдами узбекской и европейской кухни и банкетными предложениями.",
  telephone: "+998912309000",
  address: {
    "@type": "PostalAddress",
    streetAddress: "улица Дилкушо, 278",
    addressLocality: "Бухара",
    addressRegion: "Бухарская область",
    addressCountry: "UZ",
  },
  servesCuisine: ["Узбекская кухня", "Европейская кухня"],
  sameAs: [
    "https://www.instagram.com/jasmine_restaurant_buxoro/",
  ],
};

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Jasmine Premium Restaurant — ресторан в Бухаре",
    template: "%s | Jasmine Premium Restaurant",
  },

  description:
    "Jasmine Premium Restaurant в Бухаре: разнообразное меню, вкусные блюда, уютная атмосфера и банкетные предложения. Адрес: улица Дилкушо, 278. Бронирование: +998 91 230 90 00.",

  applicationName: "Jasmine Premium Restaurant",

  keywords: [
    "Jasmine Restaurant",
    "Jasmine Premium Restaurant",
    "ресторан Бухара",
    "рестораны Бухары",
    "ресторан в Бухаре",
    "кафе Бухара",
    "меню ресторана Бухара",
    "банкетный зал Бухара",
    "банкеты Бухара",
    "новогоднее меню Бухара",
    "узбекская кухня Бухара",
    "европейская кухня Бухара",
  ],

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },

  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: siteUrl,
    siteName: "Jasmine Premium Restaurant",
    title: "Jasmine Premium Restaurant — ресторан в Бухаре",
    description:
      "Откройте меню Jasmine Premium Restaurant в Бухаре. Вкусные блюда, уютная атмосфера и банкетные предложения.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Jasmine Premium Restaurant — Бухара",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Jasmine Premium Restaurant — ресторан в Бухаре",
    description:
      "Меню, блюда и банкетные предложения Jasmine Premium Restaurant в Бухаре.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(restaurantJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        <div className="app-bg" aria-hidden="true" />
        <div className="app-content">{children}</div>
      </body>
    </html>
  );
}
