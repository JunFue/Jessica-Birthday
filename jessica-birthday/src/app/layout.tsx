import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happy 23rd Birthday, Jessica! 🎂✨",
  description:
    "A special birthday celebration for Jessica Painagan. Leave a secret birthday greeting and celebrate with us!",
  keywords: ["birthday", "Jessica Painagan", "celebration", "greetings"],
  openGraph: {
    title: "Happy 23rd Birthday, Jessica! 🎂✨",
    description:
      "Join us in celebrating Jessica Painagan's 23rd birthday with heartfelt messages and warm wishes.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
