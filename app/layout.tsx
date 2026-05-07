import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guía Educativa de Inmigración USA",
  description:
    "Sitio educativo independiente con información sobre visas, residencia permanente, ciudadanía y asilo en EE.UU. No oficial.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
