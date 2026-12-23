import type { Metadata } from "next";
import { Exo } from "next/font/google";
import { Footer, Header } from "./chrome";
import { Splash } from "./splash";
import { up } from "./ui";
import "./globals.css";

const exo = Exo({ variable: "--font-exo", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Inicio - Dapetsa",
  description:
    "Dapetsa Microtech: microorganismos benéficos para la nutrición y el medio ambiente en el Ecuador desde 2004.",
  icons: { icon: up("2023/10/Favicon.png") },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${exo.variable} antialiased`} suppressHydrationWarning>
      <body className="font-sans">
        <Splash />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
