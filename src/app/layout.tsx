import type { Metadata, Viewport } from "next";
import { Inter, K2D } from "next/font/google";
import { preferencesScript } from "@/lib/preferences-script";
import "./tailwind.css";
import "./globals.scss";

const inter = Inter({ subsets: ["latin"], variable: "--font-default" });
const k2d = K2D({
  subsets: ["latin"],
  variable: "--font-highlight",
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Amanda Custodio | Fullstack Developer",
  description:
    "Portfolio of Amanda Custodio, a Fullstack developer with over 3 years of experience building enterprise web applications, REST APIs and system integrations with Angular, TypeScript, Node.js and NestJS.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#120720" },
    { media: "(prefers-color-scheme: light)", color: "#FFFDFF" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-theme and lang are changed by the script below before the first paint
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferencesScript }} />
      </head>
      <body className={`${inter.variable} ${k2d.variable} antialiased`}>{children}</body>
    </html>
  );
}
