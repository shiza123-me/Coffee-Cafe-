import "./globals.css";
import Navbar from './Navbar/page'
import { Clicker_Script, Playfair_Display } from "next/font/google";

const clickerScript = Clicker_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-clicker",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

export const metadata = {
  title: "Coffee Shop",
  description: "Ecommerce UI",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${clickerScript.variable} ${playfairDisplay.variable}`}
    >
      <body>
       
        {children}
       
      </body>
    </html>
  );
}