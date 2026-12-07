import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LeaseIQ CRE: The intelligent platform for commercial property management",
  description:
    "LeaseIQ helps commercial landlords and property managers automate lease abstraction, rent billing and CAM reconciliations with AI, without the cost and complexity of Yardi or MRI.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
