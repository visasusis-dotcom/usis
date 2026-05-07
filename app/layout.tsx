import "./globals.css";
import type { Metadata } from "next";

const TITLE = "Inmigración USA";
const DESCRIPTION =
  "Sitio sobre visas, residencia permanente, ciudadanía y asilo en EE.UU.";
const SITE_URL = "https://eeuuscis.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: TITLE,
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
