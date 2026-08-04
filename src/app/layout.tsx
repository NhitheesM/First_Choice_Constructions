import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "First Choice Engineering & Construction | Electrical Solutions Singapore",
  description: "First Choice Engineering & Construction Pte Ltd – Singapore's trusted partner for Electrical Testing & Commissioning, LV/MV/HV/EHV services, and Industrial Installation since 2016. BizSAFE Star certified.",
  keywords: "electrical engineering, commissioning, LV MV HV EHV, industrial installation, Singapore, BizSAFE, electrical testing",
  openGraph: {
    title: "First Choice Engineering & Construction",
    description: "Trusted electrical engineering partner in Singapore since 2016. BizSAFE Star certified.",
    url: "https://firstchoiceenc.com",
    siteName: "First Choice Engineering & Construction",
    type: "website",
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Outfit:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
