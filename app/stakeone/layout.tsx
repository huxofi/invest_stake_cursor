import { Metadata } from "next";

export const metadata: Metadata = {
  title: "StakeOne - Own Full Properties in Dubai",
  description: "Exclusive access to complete property ownership. No fractional shares, no middlemen. Direct ownership with full transparency. Premium real estate investment.",
  openGraph: {
    title: "StakeOne - Own Full Properties in Dubai",
    description: "Exclusive access to complete property ownership",
    type: "website",
  },
};

export default function StakeOneLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

