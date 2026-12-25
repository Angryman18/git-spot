import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import DevToolbar from "./DevToolbar";
import Splash from "./Splash";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata = {
  title: "GitSpot · Profile views for GitHub",
  description: "GitSpot: a live view counter badge for your GitHub profile, in twenty styles.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${serif.variable}`}>
      <body>
        <Splash />
        {children}
        <DevToolbar />
      </body>
    </html>
  );
}
