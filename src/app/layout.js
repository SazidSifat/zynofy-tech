import { Nunito, } from "next/font/google";
import "./globals.css";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { Toaster } from "sonner";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});


export const metadata = {
  title: "Zynofy Tech",
  description: "Your Trusted Business Partner ",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${nunito.variable}  antialiased`}>
        <Navbar />
        <main>
          {children}
          <Toaster expand={false} richColors position="top-center" />
        </main>
        <Footer />
      </body>
    </html>
  );
}
