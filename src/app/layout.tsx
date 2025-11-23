import type { Metadata } from "next";
import "../../css/globals.css";
import "../../css/nav.css";
import "../../css/itemPage.css";
import "../../css/formView.css";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "MOMS Internship Tracker",
  description: "Internship Tracker for keeping track of what jobs you've applied to.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
