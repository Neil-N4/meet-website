import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: {
    default: "Meet! | Student Connection Platform",
    template: "%s | Meet!",
  },
  description:
    "Meet! helps college students discover people, communities, and events in a safer, more intentional student-only environment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="bg-[var(--background)] text-[var(--foreground)] antialiased">
        <div className="relative min-h-screen overflow-x-hidden">
          <div className="pointer-events-none absolute inset-0 -z-10 fine-grid opacity-30" />
          <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[28rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,156,255,0.09),transparent_58%)] blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-[-10rem] -z-10 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(124,156,255,0.06),transparent_60%)] blur-3xl" />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
