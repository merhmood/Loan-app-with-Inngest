import type { Metadata } from "next";

import "./globals.scss";

export const metadata: Metadata = {
  title: "Inngest + Nextjs",
  description: "Inngest application with Nextjs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div id="modal"></div>
        {children}
      </body>
    </html>
  );
}
