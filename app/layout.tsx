import type { Metadata } from "next";
import { Zen_Dots, Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const zenDots = Zen_Dots({
  weight: "400",
  variable: "--font-zen-dots",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BNB Chain Airdrop Alliance Program",
  description: "Join the BNB Chain Airdrop Alliance Program and get rewarded!",
  icons: {
    icon: "/images/bnb.png",
  },
};

import { WalletModalProvider } from "@/context/WalletModalContext";
import { Web3Provider } from "@/context/Web3Provider";
import { AlertProvider } from "@/context/AlertContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${zenDots.variable} ${spaceGrotesk.variable} antialiased font-sans`}
      >
        <Web3Provider>
          <AlertProvider>
            <WalletModalProvider>
              {children}
            </WalletModalProvider>
          </AlertProvider>
        </Web3Provider>
      </body>
    </html>
  );
}
