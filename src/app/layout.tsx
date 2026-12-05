import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blockchain Club",
  description: "Decentralized systems, protocol engineering, and open-source research.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans bg-paper text-charcoal antialiased selection:bg-electric selection:text-white">
        {children}
      </body>
    </html>
  );
}
