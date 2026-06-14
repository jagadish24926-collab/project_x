import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-serif-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Oz | Hyperlocal Luxury Fashion Marketplace Hyderabad",
  description: "Browse premium collections from Hyderabad's finest boutiques and clothing stores. Get same-day delivery on authentic local designer wear and high-street fashion.",
  keywords: "Oz, fashion marketplace, Hyderabad boutiques, same-day delivery, luxury wear, designer clothing Hyderabad, local fashion, Jubilee Hills boutiques, Banjara Hills boutiques",
  authors: [{ name: "Oz Fashion Inc." }],
  metadataBase: new URL("https://oz.luxury"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://oz.luxury",
    title: "Oz | Hyperlocal Luxury Fashion Marketplace Hyderabad",
    description: "Browse premium collections from Hyderabad's finest boutiques and clothing stores. Get same-day delivery on authentic local designer wear and high-street fashion.",
    siteName: "Oz Fashion",
    images: [
      {
        url: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800",
        width: 800,
        height: 600,
        alt: "Oz Luxury Fashion Marketplace",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Oz | Hyperlocal Luxury Fashion Marketplace Hyderabad",
    description: "Connect with Hyderabad's elite local boutiques. Same-day delivery on luxury fashion.",
    images: ["https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800"],
    creator: "@oz_luxury",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://oz.luxury/#organization",
        "name": "Oz Luxury Fashion",
        "url": "https://oz.luxury",
        "logo": {
          "@type": "ImageObject",
          "url": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300",
          "caption": "Oz Luxury logo"
        },
        "sameAs": [
          "https://twitter.com/oz_luxury",
          "https://instagram.com/oz_luxury",
          "https://linkedin.com/company/oz-luxury"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+91-98765-43210",
          "contactType": "concierge support",
          "areaServed": "IN",
          "availableLanguage": ["en"]
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://oz.luxury/#website",
        "url": "https://oz.luxury",
        "name": "Oz Luxury",
        "publisher": {
          "@id": "https://oz.luxury/#organization"
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://oz.luxury/shop?search={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "LocalBusiness",
        "name": "Oz Hyperlocal Fashion Marketplace",
        "image": "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800",
        "telephone": "+91-98765-43210",
        "priceRange": "$$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Road No. 36, Plot 42, Jubilee Hills",
          "addressLocality": "Hyderabad",
          "addressRegion": "Telangana",
          "postalCode": "500033",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "17.4338",
          "longitude": "78.4016"
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
          ],
          "opens": "10:00",
          "closes": "20:00"
        }
      }
    ]
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorantGaramond.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-black selection:bg-gold selection:text-black">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
