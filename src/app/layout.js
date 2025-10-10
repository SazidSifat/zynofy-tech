import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { Toaster } from "sonner";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata = {
  title: "Zynofy Tech",
  description: "Your Trusted Business Partner",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="antialiased">
        <header>
          <Navbar />
        </header>
        <main>
          {children}
          <Toaster expand={false} richColors position="top-center" />
        </main>
        <footer>
          <Footer />
        </footer>
      </body>
    </html>
  );
}
