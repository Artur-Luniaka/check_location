import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Check Location",
  description: "Определение местоположения пользователя",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
