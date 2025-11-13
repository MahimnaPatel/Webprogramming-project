import type { Metadata } from "next";
import "../../css/globals.css";

export const metadata: Metadata = {
  title: "Resume",
  description: "JSON to React Components Resume",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
