import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { SessionProvider } from "@/components/providers/session-provider";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Savoria Restaurant - Fine Dining Experience",
    template: "%s | Savoria Restaurant",
  },
  description:
    "Experience culinary excellence at Savoria. We blend traditional recipes with modern techniques to create unforgettable dining experiences.",
  keywords: [
    "restaurant",
    "fine dining",
    "Italian food",
    "pizza",
    "pasta",
    "burgers",
    "reservations",
  ],
  authors: [{ name: "Savoria Restaurant" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Savoria Restaurant",
    title: "Savoria Restaurant - Fine Dining Experience",
    description:
      "Experience culinary excellence at Savoria. We blend traditional recipes with modern techniques to create unforgettable dining experiences.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Savoria Restaurant - Fine Dining Experience",
    description:
      "Experience culinary excellence at Savoria. We blend traditional recipes with modern techniques to create unforgettable dining experiences.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <SessionProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <Toaster position="top-right" richColors />
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
