import "./globals.css";
import { Toaster } from "sonner";

export const metadata = {
  title:
    "Lean Agile Retrospective Automation Web App - Smart Feedback & Team Improvement",
  description:
    "A smart web app built with Next.js to automate Agile retrospectives. Collect team feedback, analyze sentiment, categorize responses, and prioritize issues to improve team performance.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="icon"
          type="image/png"
          href="/favicon-96x96.png"
          sizes="96x96"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <meta
          name="apple-mobile-web-app-title"
          content="Lean Agile Retrospective Automation"
        />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body cz-shortcut-listen="true">
        {children}

        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
