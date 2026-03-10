import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Explorador Cultural",
  description: "Descubrí libros, cine y eventos filtrados por tu perfil intelectual",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
