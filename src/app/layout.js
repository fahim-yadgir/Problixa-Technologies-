import { Bricolage_Grotesque, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const head = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-head" });
const body = Source_Sans_3({ subsets: ["latin"], variable: "--font-body" });

export const metadata = { title: "Problixa", description: "Turning Ideas Into Powerful Digital Solutions." };

export default function RootLayout({ children }) {
  return <html lang="en" className={`${head.variable} ${body.variable}`}><body>{children}</body></html>;
}
