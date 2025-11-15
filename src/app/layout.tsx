import type { Metadata } from "next";
import "../../css/globals.css";
import "../../css/nav.css";
import "../../css/itemPage.css";
import "../../css/formView.css";
import { AuthProvider } from "../../AuthContext";

export const metadata: Metadata = {
  title: "Resume",
  description: "JSON to React Components Resume",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <html lang="en">
        <body>{children}</body>
      </html>
    </AuthProvider>
  );
}
