import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Golden Visa - 10-Year Residency in Dubai",
  description: "Secure your future in Dubai with the Golden Visa. Long-term residency through real estate investment with full family sponsorship rights. Calculate costs and check eligibility.",
  openGraph: {
    title: "Golden Visa - 10-Year Residency in Dubai",
    description: "Secure your future in Dubai with the Golden Visa",
    type: "website",
  },
};

export default function GoldenVisaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

