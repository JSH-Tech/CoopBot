import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import MenuModerateur from "@/components/menu/MenuModerateur";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Chat bot la cite",
  description: "Chat bot for la cite FAQ",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">

      <body className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}>

        <div className="flex-1">
          <MenuModerateur />
          {children}
        </div>
      </body>
    </html>
  );
}
