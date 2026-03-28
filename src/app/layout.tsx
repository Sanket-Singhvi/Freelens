import type { Metadata } from "next";
import { Outfit, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { AuroraBackground } from "@/components/aurora-background";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Freelens | Marketplace for Studios and Freelancers",
  description:
    "Discover freelance camera projects, list studio gear, and rent production equipment in one marketplace.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${spaceGrotesk.variable} h-full`}
    >
      <body className="min-h-full bg-sky-50 text-slate-800">
        <div className="relative flex min-h-screen flex-col">
          <AuroraBackground />
          <Navbar />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
