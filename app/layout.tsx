import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { Figtree, Geist_Mono, Spectral } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/nav-bar";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const spectral = Spectral({
  variable: "--font-spectral",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Akbar Tokochev",
  description:
    "Akbar Tokochev. Software engineer working across AI, robotics, and full-stack systems. MSc Computer Science at KIT.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${figtree.variable} ${geistMono.variable} ${spectral.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <NavBar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
