import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import FeaturedProducts from "./components/FeaturedProducts";
import AboutTrust from "./components/AboutTrust";
import TestimonialSlider from "./components/TestimonialSlider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Mattel Elegant Collections",
  description: "A collection of elegant and timeless wears for the modern individuals by Mattel.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <Hero />
        <FeaturedProducts />
        <AboutTrust />
        <TestimonialSlider />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
