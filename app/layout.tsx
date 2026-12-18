import type { Metadata } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chao Vanthoung - Full-Stack Developer Portfolio",
  description:
    "Portfolio of Chao Vanthoung, a Computer Science graduate and Full-Stack Developer experienced in React, Next.js, Spring Boot, and Microservice Architecture.",
  keywords: [
    "Chao Vanthoung",
    "Full-Stack Developer",
    "React Developer",
    "Next.js Portfolio",
    "Spring Boot",
    "Microservices",
    "Web Developer Cambodia",
  ],
};

const themeScript = `try{var t=localStorage.getItem("theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${archivo.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
