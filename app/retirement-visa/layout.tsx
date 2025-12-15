import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Retirement Visa - Retire in Dubai",
  description: "Start your retirement journey in Dubai with the Retirement Visa. Enjoy tax-free living, world-class healthcare, and a vibrant lifestyle. Calculate costs and check eligibility.",
  openGraph: {
    title: "Retirement Visa - Retire in Dubai",
    description: "Start your retirement journey in Dubai",
    type: "website",
  },
};

export default function RetirementVisaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

