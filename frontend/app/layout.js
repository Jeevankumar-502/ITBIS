import "./globals.css";

export const metadata = {
  title: "ITBIS",
  description: "Insider Threat Behavioral Intelligence System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
