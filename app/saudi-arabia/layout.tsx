import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Saudi Arabia - Vision 2030 Real Estate Investment",
  description: "Invest in Saudi Arabia's transformative real estate market. Explore funds and properties aligned with Vision 2030. Regulated investment opportunities.",
  openGraph: {
    title: "Saudi Arabia - Vision 2030 Real Estate Investment",
    description: "Invest in Saudi Arabia's transformative real estate market",
    type: "website",
  },
};

export default function SaudiArabiaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

