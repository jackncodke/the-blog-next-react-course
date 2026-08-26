import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Blog = Este é um blog com Next.js",
  description: "Aqui é descrição da página",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="bg-red-500">{children}</div>
      </body>
    </html>
  );
}
