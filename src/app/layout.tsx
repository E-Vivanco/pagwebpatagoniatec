import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Grupo Patagonia | Seguridad Privada Inteligente en Chile",
  description: "Seguridad privada para empresas en Chile. Guardias profesionales, cámaras inteligentes, control de acceso y monitoreo 24/7. Más de 20 años protegiendo lo más importante.",
  keywords: ["seguridad privada", "guardias de seguridad", "cámaras de vigilancia", "control de acceso", "monitoreo 24 horas", "seguridad empresarial", "Chile"],
  authors: [{ name: "Grupo Patagonia" }],
  openGraph: {
    title: "Grupo Patagonia | Seguridad Privada Inteligente",
    description: "Protección integral para empresas con tecnología avanzada y guardias profesionales.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    locale: "es_CL",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Grupo-Patagonia",
              "url": "https://grupo-patagonia.com/",
              "logo": "https://grupo-patagonia.com/logo.png",
              "description": "Empresa de seguridad privada con más de 20 años de experiencia en Chile",
              "address": {
                "@type": "PostalAddress",
                "addressRegion": "Santiago",
                "addressCountry": "CL"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+56-9-98425356",
                "contactType": "customer service"
              },
              "areaServed": "Chile"
            })
          }}
        />
      </body>
    </html>
  );
}
