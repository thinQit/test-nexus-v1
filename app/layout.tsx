import type { Metadata } from "next";
import { Syne, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SiteNavbar from "@/components/SiteNavbar";
import SiteFooter from "@/components/SiteFooter";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-heading",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "NexusGG — Esports Tournament Event",
  description:
    "NexusGG hosts bold, high-energy esports tournaments with live brackets, verified teams, and real prize pools.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${syne.variable} ${spaceGrotesk.variable} bg-background text-foreground antialiased`}
      >
        <SiteNavbar
          logo="NexusGG"
          navItems={[
            { label: "Home", href: "/" },
            { label: "Leaderboard", href: "/leaderboard" },
            { label: "Sponsors", href: "/sponsors" },
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
          ]}
          ctaLabel="Register"
          ctaHref="/register"
        />
        {children}
        <SiteFooter
          brand="NexusGG"
          description="Where squads clash and champions rise."
          columns={[
            {
              title: "Event",
              links: [
                { label: "Home", href: "/" },
                { label: "Leaderboard", href: "/leaderboard" },
                { label: "Sponsors", href: "/sponsors" },
              ],
            },
            {
              title: "Players",
              links: [
                { label: "Register", href: "/register" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
              ],
            },
            {
              title: "Watch",
              links: [
                { label: "Twitch", href: "https://twitch.tv/nexusgg" },
                { label: "YouTube", href: "https://youtube.com/@nexusgg" },
                { label: "Discord", href: "https://discord.gg/nexusgg" },
              ],
            },
          ]}
          copyright="© 2026 NexusGG. All rights reserved."
        />
      </body>
    </html>
  );
}
