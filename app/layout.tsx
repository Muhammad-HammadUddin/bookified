import {ClerkProvider} from "@clerk/nextjs";
import type { Metadata } from "next";
import { Geist, Geist_Mono, IBM_Plex_Serif, Mona_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
const ibmPlexSerif=IBM_Plex_Serif({
  variable: "--font-ibm-plex-serif",
 
 
subsets: ["latin"],
  weight:["400","500","600","700"],
  display:"swap"
});

const monaSans=Mona_Sans({
  variable:"--font-mona-sans",
  subsets:["latin"],
  weight:["400","500","600","700"],
  display:"swap"
});
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Create Next App",
  description: "Transfor your books into interactive AI conversation.Upload PDFs, and chat with your books using AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ibmPlexSerif.variable} ${monaSans.variable} h-full antialiased relative font-sans antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ClerkProvider>
          <Navbar />
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}