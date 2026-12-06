import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blockchain RBU — Student Web3 Chapter",
  description: "Decentralized systems, protocol engineering, and open-source research at RBU.",
  icons: {
    icon: "/images/rbu-logo.png",
    shortcut: "/images/rbu-logo.png",
    apple: "/images/rbu-logo.png",
  },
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
