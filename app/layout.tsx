import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "./globals.css";
import "./paginas.css";
import Providers from "./providers";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "UPLift — Pequenas ações, impactos gigantes",
  description:
    "Conectamos sua generosidade a quem mais precisa. Doe, acumule UPLift Points e acompanhe seu impacto.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <body>
        <Providers>
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
