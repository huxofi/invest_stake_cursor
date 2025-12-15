"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Card from "@/components/ui/Card";
import { Crown, Star, Gift, Percent, Users, Sparkles } from "lucide-react";

interface Tier {
  name: string;
  level: number;
  threshold: string;
  gradient: string;
  icon: typeof Crown;
  benefits: {
    cashback: string;
    referralBonus: string;
    priorityAccess: boolean;
    exclusiveEvents: boolean;
    dedicatedSupport: boolean;
  };
}

const tiers: Tier[] = [
  {
    name: "Intro",
    level: 1,
    threshold: "AED 0 - 9,999",
    gradient: "from-gray-400 to-gray-600",
    icon: Star,
    benefits: {
      cashback: "0.5%",
      referralBonus: "AED 50",
      priorityAccess: false,
      exclusiveEvents: false,
      dedicatedSupport: false,
    },
  },
  {
    name: "Plus",
    level: 2,
    threshold: "AED 10,000 - 49,999",
    gradient: "from-blue-400 to-blue-600",
    icon: Star,
    benefits: {
      cashback: "1%",
      referralBonus: "AED 100",
      priorityAccess: false,
      exclusiveEvents: false,
      dedicatedSupport: false,
    },
  },
  {
    name: "Pro",
    level: 3,
    threshold: "AED 50,000 - 249,999",
    gradient: "from-purple-400 to-purple-600",
    icon: Star,
    benefits: {
      cashback: "1.5%",
      referralBonus: "AED 200",
      priorityAccess: true,
      exclusiveEvents: false,
      dedicatedSupport: false,
    },
  },
  {
    name: "Elite",
    level: 4,
    threshold: "AED 250,000 - 999,999",
    gradient: "from-amber-400 to-amber-600",
    icon: Crown,
    benefits: {
      cashback: "2%",
      referralBonus: "AED 500",
      priorityAccess: true,
      exclusiveEvents: true,
      dedicatedSupport: false,
    },
  },
  {
    name: "Prestige",
    level: 5,
    threshold: "AED 1,000,000+",
    gradient: "from-yellow-300 via-amber-400 to-orange-500",
    icon: Crown,
    benefits: {
      cashback: "3%",
      referralBonus: "AED 1,000",
      priorityAccess: true,
      exclusiveEvents: true,
      dedicatedSupport: true,
    },
  },
];

export default function TiersAndRewardsPage() {
  const [selectedTier, setSelectedTier] = useState<Tier>(tiers[2]);
  const [referralCount, setReferralCount] = useState<number>(1);
  const [investmentAmount, setInvestmentAmount] = useState<number>(50000);

  const calculateReferralReward = (tier: Tier, count: number) => {
    const baseReward = parseInt(tier.benefits.referralBonus.replace("AED ", "").replace(",", ""));
    return baseReward * count;
  };

  const getCurrentTier = (amount: number): Tier => {
    if (amount >= 1000000) return tiers[4];
    if (amount >= 250000) return tiers[3];
    if (amount >= 50000) return tiers[2];
    if (amount >= 10000) return tiers[1];
    return tiers[0];
  };

  const currentTier = getCurrentTier(investmentAmount);
  const nextTier = tiers.find((t) => t.level > currentTier.level) || tiers[4];
  const progressToNext = nextTier
    ? Math.min(
        ((investmentAmount - parseInt(currentTier.threshold.split(" - ")[0].replace("AED ", "").replace(",", ""))) /
          (parseInt(nextTier.threshold.split(" - ")[0].replace("AED ", "").replace(",", "")) -
            parseInt(currentTier.threshold.split(" - ")[0].replace("AED ", "").replace(",", "")))) *
          100,
        100
      )
    : 100;

  return (
    <div className="min-h-screen bg-[#f9fafb] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl lg:text-5xl font-bold text-[#0f172a] mb-4">
            Tiers & Rewards
          </h1>
          <p className="text-lg text-gray-600">
            Unlock exclusive benefits as you invest more
          </p>
        </motion.div>

        {/* Interactive Ladder */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h2 className="text-3xl font-bold text-[#0f172a] mb-4 text-center">
              Your Journey
            </h2>
            <p className="text-gray-600 text-center">
              Invest AED {investmentAmount.toLocaleString()} to reach {nextTier.name} tier
            </p>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-center mb-8">
            {tiers.map((tier, index) => (
              <motion.button
                key={tier.name}
                onClick={() => setSelectedTier(tier)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative flex flex-col items-center p-6 rounded-2xl transition-all ${
                  selectedTier.name === tier.name
                    ? "bg-white shadow-xl scale-105"
                    : "bg-white shadow-sm hover:shadow-md"
                }`}
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${tier.gradient} rounded-2xl flex items-center justify-center mb-4`}
                >
                  <tier.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-xl font-bold text-[#0f172a] mb-1">{tier.name}</div>
                <div className="text-xs text-gray-600 text-center">{tier.threshold}</div>
                {selectedTier.name === tier.name && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2"
                  >
                    <Sparkles className="w-6 h-6 text-[#00d09c]" />
                  </motion.div>
                )}
              </motion.button>
            ))}
          </div>

          {/* Progress Bar */}
          <Card className="p-6 mb-8">
            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Current: {currentTier.name}</span>
                <span>Next: {nextTier.name}</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${progressToNext}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-full bg-gradient-to-r from-[#00d09c] to-[#00b88a] rounded-full"
                />
              </div>
            </div>
            <div className="text-center text-sm text-gray-600">
              {progressToNext < 100
                ? `${progressToNext.toFixed(0)}% to next tier`
                : "Maximum tier reached!"}
            </div>
          </Card>
        </section>

        {/* Benefits Matrix */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl font-bold text-[#0f172a] mb-4">
              {selectedTier.name} Tier Benefits
            </h2>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedTier.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#00d09c]/10 rounded-xl flex items-center justify-center">
                      <Percent className="w-6 h-6 text-[#00d09c]" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Cashback</div>
                      <div className="text-2xl font-bold text-[#0f172a]">
                        {selectedTier.benefits.cashback}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#00d09c]/10 rounded-xl flex items-center justify-center">
                      <Gift className="w-6 h-6 text-[#00d09c]" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Referral Bonus</div>
                      <div className="text-2xl font-bold text-[#0f172a]">
                        {selectedTier.benefits.referralBonus}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#00d09c]/10 rounded-xl flex items-center justify-center">
                      <Star className="w-6 h-6 text-[#00d09c]" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Priority Access</div>
                      <div className="text-lg font-semibold text-[#0f172a]">
                        {selectedTier.benefits.priorityAccess ? "Yes" : "No"}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#00d09c]/10 rounded-xl flex items-center justify-center">
                      <Users className="w-6 h-6 text-[#00d09c]" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Exclusive Events</div>
                      <div className="text-lg font-semibold text-[#0f172a]">
                        {selectedTier.benefits.exclusiveEvents ? "Yes" : "No"}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Referral Calculator */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl font-bold text-[#0f172a] mb-4">
              Referral Calculator
            </h2>
            <p className="text-gray-600">
              Calculate your potential earnings from referrals
            </p>
          </motion.div>

          <Card className="p-8 max-w-2xl mx-auto">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Referrals
                </label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={referralCount}
                  onChange={(e) => {
                    const value = parseInt(e.target.value) || 1;
                    setReferralCount(Math.max(1, Math.min(100, value)));
                  }}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00d09c] text-lg"
                />
              </div>
              <div className="p-6 bg-[#f9fafb] rounded-xl">
                <div className="text-sm text-gray-600 mb-2">Potential Earnings</div>
                <div className="text-4xl font-bold text-[#00d09c]">
                  AED {calculateReferralReward(selectedTier, referralCount).toLocaleString()}
                </div>
                <div className="text-sm text-gray-600 mt-2">
                  Based on {selectedTier.name} tier ({selectedTier.benefits.referralBonus} per
                  referral)
                </div>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}

