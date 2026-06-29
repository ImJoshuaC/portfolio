import type { Metadata } from "next";
import { Inter, Geist_Mono, Lato } from "next/font/google";
import "./globals.css";
import "devicon/devicon.min.css";
import NavBar from "@/components/ui/NavBar";
import ThemeProvider from "@/components/ThemeProvider";
import ThemeToggle from "@/components/ui/ThemeToggle";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const lato = Lato({
  variable: "--font-lato",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Joshua Carreon",
  description: "Gabriel Joshua Carreon's Web Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${lato.variable} ${geistMono.variable} h-full antialiased snap-y snap-mandatory scroll-smooth`}
    >
      <body className="min-h-dvh flex flex-col">
        <ThemeProvider>
          <NavBar></NavBar>
          {children}
          <ThemeToggle />
        </ThemeProvider>
      </body>
    </html>
  );
}
