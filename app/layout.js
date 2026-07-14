import CursorRipple from "./components/Effects/CursorRipple";
import CookieBanner from "./components/CookieBanner";
import GlobalSFXProvider from "./components/GlobalSFXProvider";
import { AuthProvider } from "@/app/providers/AuthProvider";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Medicle",
    template: "%s | Medicle",
  },
  description:
    "Master Audiology and Speech-Language Pathology through interactive learning, flashcards, clinical cases and diagnostic reasoning.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
  <AuthProvider>
    <CursorRipple />
    <CookieBanner />
    <GlobalSFXProvider />
    {children}
  </AuthProvider>
</body>
    </html>
  );
}
