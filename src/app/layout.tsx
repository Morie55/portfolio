import "@fontsource-variable/space-grotesk";
import "./globals.css";
import type { Metadata } from "next";
import MotionProvider from "@/components/MotionProvider";

export const metadata: Metadata = {
  title: "Morie Keita | Software Developer and Database Engineer",
  description: "Software developer in Freetown building web, mobile and database-driven business applications.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
