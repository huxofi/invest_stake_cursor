import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tiers & Rewards - Unlock Exclusive Benefits",
  description: "Unlock exclusive benefits as you invest more. Calculate referral rewards and track your tier progression. Cashback, priority access, and exclusive events.",
  openGraph: {
    title: "Tiers & Rewards - Unlock Exclusive Benefits",
    description: "Unlock exclusive benefits as you invest more",
    type: "website",
  },
};

export default function TiersAndRewardsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

