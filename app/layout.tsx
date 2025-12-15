import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Invest - Dubai and Saudi Arabia Real Estate Investing",
  description: "Invest in Dubai and Saudi Arabia real estate with 10.1% average returns. Regulated by DFSA/CMA. Download the app today.",
  keywords: ["real estate investment", "Dubai property", "Saudi Arabia investment", "fractional ownership", "property investment UAE"],
  authors: [{ name: "Invest" }],
  openGraph: {
    title: "Invest - Dubai and Saudi Arabia Real Estate Investing",
    description: "Invest in Dubai and Saudi Arabia real estate with 10.1% average returns",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Invest - Dubai and Saudi Arabia Real Estate Investing",
    description: "Invest in Dubai and Saudi Arabia real estate with 10.1% average returns",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} font-sans antialiased`}
        style={{ margin: 0, padding: 0 }}
      >
        <Header />
        <main style={{ minHeight: "100vh" }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
