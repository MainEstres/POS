import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Usamos Inter desde Google Fonts
import "./globals.css";
import { StoreProvider } from "@/lib/context/StoreContext";
import { Navbar } from "@/components/organisms/Navbar";

// Configuración de la fuente Inter
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Vibe POS PWA",
  description: "Punto de Venta Minimalista",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${inter.variable} antialiased`}
      >
        <StoreProvider>
          <div className="flex flex-col h-screen overflow-hidden">
            <Navbar />
            <div className="flex-1 overflow-auto bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white via-[#E7E5DF] to-[#D3D0CB]">
              {children}
            </div>
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
