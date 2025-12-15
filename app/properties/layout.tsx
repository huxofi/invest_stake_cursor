import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Properties - Invest in Dubai and Saudi Arabia Real Estate",
  description: "Browse investment opportunities in Dubai and Saudi Arabia. Filter by location and status. View property details, returns, and funding progress.",
  openGraph: {
    title: "Properties - Invest in Dubai and Saudi Arabia Real Estate",
    description: "Browse investment opportunities in Dubai and Saudi Arabia",
    type: "website",
  },
};

export default function PropertiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

