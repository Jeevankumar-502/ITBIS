import "./globals.css";
import { Analytics } from "@vercel/analytics/react";

export const metadata = {
  title: "ITBIS",
  description: "Insider Threat Behavioral Intelligence System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
