import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cedarwell Family Health | Healthcare for Every Stage of Life",
  description:
    "Personalized primary care for individuals and families in Denver, Colorado. Preventive care, family medicine, chronic care, and same-week appointments.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  keywords: [
    "family medicine",
    "primary care",
    "Denver healthcare",
    "preventive care",
    "pediatric care",
    "Cedarwell Family Health",
  ],
  openGraph: {
    title: "Cedarwell Family Health | Healthcare for Every Stage of Life",
    description:
      "Personalized primary care for individuals and families — preventive checkups to ongoing health needs, all in one place.",
    siteName: "Cedarwell Family Health",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/hero.png",
        width: 1200,
        height: 800,
        alt: "Cedarwell Family Health — doctor with patient and family",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `@import url("https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap");`,
          }}
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
