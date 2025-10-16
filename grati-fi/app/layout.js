import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
const inter = Inter({ subsets: ["latin"] });
import SessionWrapper from "@/components/SessionWrapper";
export const metadata = {
  title: "GratiFi-Fuel Dreams and Fund Change",
  description: " Empowering ideas through community-driven funding",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`{inter.className} min-h-screen [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)] `}>
      <SessionWrapper>
        <Navbar/>
        <div className="  ">
  {children}
</div>

       
        <Footer/>
        </SessionWrapper>
        </body>
    </html>
  );
}
