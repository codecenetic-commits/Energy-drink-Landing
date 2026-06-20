import { Outfit, Space_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata = {
  title: "Dragon Energy | Unleash the Beast - Premium Energy Drink",
  description: "Formulated for extreme performance, mental focus, and unyielding stamina. Feel the fire with Dragon Energy drink. Zero sugar crash, pure adrenaline.",
  keywords: ["energy drink", "dragon energy", "performance boost", "caffeine", "stamina", "focus", "gaming drink", "fitness energy"],
  authors: [{ name: "Dragon Energy Team" }],
  creator: "Dragon Energy",
  publisher: "Dragon Energy",
  manifest: "/manifest.json",
  themeColor: "#ff2a00",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dragonenergy.com",
    siteName: "Dragon Energy",
    title: "Dragon Energy | Unleash the Beast",
    description: "Formulated for extreme performance, mental focus, and unyielding stamina.",
    images: [
      {
        url: "/Images/products/original.png",
        width: 1200,
        height: 630,
        alt: "Dragon Energy - Original Flavor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dragon Energy | Unleash the Beast",
    description: "Feel the fire with Dragon Energy drink. Zero sugar crash, pure adrenaline.",
    images: ["/Images/products/original.png"],
    creator: "@dragonenergy",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Dragon Energy",
    "url": "https://dragonenergy.com",
    "logo": "https://dragonenergy.com/Images/products/original.png",
    "description": "Premium energy drinks formulated for extreme performance and focus.",
    "sameAs": [
      "https://twitter.com/dragonenergy",
      "https://instagram.com/dragonenergy",
      "https://youtube.com/dragonenergy"
    ]
  };

  return (
    <html lang="en" className={`${outfit.variable} ${spaceMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
