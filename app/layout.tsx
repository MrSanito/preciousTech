import type { Metadata } from "next";
import { Montserrat, Roboto, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Precious Tech Academy — Learn AI, Software Dev, Data & Tech Skills in Nigeria",
  description:
    "Launch your tech career with instructor-led, project-based bootcamps in AI, Software Development, Data Science, Cybersecurity, Cloud & Design. Online or in our Lagos & Abuja hackerspaces.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${roboto.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased selection:bg-[#e50914] selection:text-white">
        {children}
      </body>
    </html>
  );
}
