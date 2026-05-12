import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Etsy Keyword Spy – Track Competitor Keywords on Etsy",
  description: "Monitor competitor Etsy listings for keyword changes and ranking movements. Stay ahead with real-time alerts."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c78ddf86-eec4-4a09-8fa6-88056022175c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
