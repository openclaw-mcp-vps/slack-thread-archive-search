import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SlackSearch — AI-Powered Slack Thread Archive Search",
  description: "Search archived Slack threads with AI summaries and key decision extraction. Built for engineering teams and product managers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="118ee5d4-3a88-41ea-b051-9cca59031c33"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
