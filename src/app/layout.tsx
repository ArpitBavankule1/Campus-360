import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "CampusLens AI — Smart College Connect & Campus Assistant",
    template: "%s | CampusLens AI",
  },
  description:
    "One smart platform connecting students, faculty and college administration with everything you need for a better campus experience.",
  keywords: [
    "campus",
    "college",
    "student portal",
    "AI assistant",
    "timetable",
    "campus explorer",
  ],
};

import { AuthProvider } from "@/components/layout/auth-provider";
import { RealtimeProvider } from "@/lib/realtime/realtime-provider";
import { RealtimeToastContainer } from "@/components/realtime/realtime-toast";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          <RealtimeProvider>
            {children}
            <RealtimeToastContainer />
          </RealtimeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
