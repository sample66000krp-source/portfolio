import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alimbrary Codebase | Premium Web & AI Solutions",
  description: "Expert web development, custom systems, UI/UX design, and AI-powered solutions for modern businesses.",
  keywords: "web development, custom systems, UI design, AI chatbot, digital transformation",
  authors: [{ name: "Alimbrary" }],
  openGraph: {
    title: "Alimbrary Codebase | Premium Web & AI Solutions",
    description: "Expert web development, custom systems, UI/UX design, and AI-powered solutions for modern businesses.",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Alimbrary-logo-round-NfQsf0BNS6SbOcBCyso4jHTvWYR2NJ.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#0D9488",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-background">
      <head />
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
