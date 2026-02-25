import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Inteligencias Múltiples | Descubre tu Potencial",
  description:
    "Explora la teoría de las inteligencias múltiples de Howard Gardner. Descubre qué tipo de inteligencia predomina en ti a través de nuestro test interactivo.",
  keywords: [
    "inteligencias múltiples",
    "Howard Gardner",
    "test de inteligencias",
    "educación",
    "aprendizaje",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${inter.variable} antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
