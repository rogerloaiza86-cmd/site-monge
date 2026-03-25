import type { Metadata } from "next";
import { Work_Sans, Inter } from "next/font/google";
import "./globals.css";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lycée Polyvalent Monge | L'Excellence Académique",
  description: "Lycée des métiers de l'automobile et de la logistique — Former les experts de la mobilité de demain.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="light">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body
        className={`${workSans.variable} ${inter.variable} bg-background text-on-background antialiased selection:bg-primary-fixed selection:text-on-primary-fixed flex flex-col min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
