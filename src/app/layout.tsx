import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { generateFeeds } from "./lib/generate-feeds";
import ThemeToggle from "././components/ThemeToggle"; // Import the new file

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Next.js Blog Platform",
  description: "High-performance SEO optimized blog",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  
  // Requirement 9 & 10: Generate Sitemap/RSS
  generateFeeds();

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <nav className="p-6 flex justify-between items-center max-w-4xl mx-auto">
            <a href="/" className="font-bold text-xl">MyBlog</a>
            <ThemeToggle />
          </nav>
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}