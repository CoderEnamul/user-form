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
  title: "Serve Action",
  description: "Next.js Server Action Example",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className= "px-5 "
      >
        <main className=" rounded mx-auto max-w-4xl px-5 min-h-7">
          {children}
        </main>
      </body>
    </html>
  );
}
