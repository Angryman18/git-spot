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

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const description =
  "A live profile-view counter badge for your GitHub README. 20 badge styles, one line of Markdown, no sign-up.";

export const metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: "GitSpot",
  description,
  applicationName: "GitSpot",
  keywords: ["GitHub", "profile views", "view counter", "README badge", "GitHub profile", "visitor counter"],
  authors: [{ name: "Shyam Mahanta", url: "https://x.com/0xShyam0x" }],
  creator: "Shyam Mahanta",
  openGraph: {
    type: "website",
    siteName: "GitSpot",
    title: "GitSpot",
    description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "GitSpot",
    description,
    creator: "@0xShyam0x",
  },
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
