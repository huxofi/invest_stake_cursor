"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import { Check, X, Calendar, FileText, Eye, Zap, DollarSign } from "lucide-react";

export default function StakeOnePage() {
  const [inventoryType, setInventoryType] = useState<"off-plan" | "ready">("off-plan");

  const comparisonData = [
    {
      feature: "Commission",
      stakeone: true,
      traditional: "2-5%",
      icon: DollarSign,
    },
    {
      feature: "Paperwork",
      stakeone: true,
      traditional: false,
      icon: FileText,
    },
    {
      feature: "Transparency",
      stakeone: true,
      traditional: false,
      icon: Eye,
    },
    {
      feature: "Speed",
      stakeone: true,
      traditional: false,
      icon: Zap,
    },
  ];

  const processSteps = [
    {
      step: "Reserve",
      title: "Reserve Your Property",
      description: "Browse our curated selection of premium properties and reserve your unit with a simple click.",
    },
    {
      step: "Confirm",
      title: "Confirm & Complete",
      description: "Review all details, complete documentation digitally, and finalize your purchase.",
    },
    {
      step: "Track",
      title: "Track Your Investment",
      description: "Monitor your property's performance, rental income, and appreciation in real-time.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0b1220] text-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-to-b from-[#0b1220] to-[#1a1f2e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-block px-4 py-2 bg-[#00d09c]/20 text-[#00d09c] rounded-full text-sm font-semibold mb-6">
              Premium Product
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold mb-6">
              Own Full Properties
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 mb-8">
              Exclusive access to complete property ownership. No fractional shares, no
              middlemen. Direct ownership with full transparency.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-[#00d09c] text-white rounded-xl font-semibold text-lg hover:bg-[#00b88a] transition-colors"
              >
                View Inventory
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-transparent border-2 border-white/20 text-white rounded-xl font-semibold text-lg hover:border-white/40 transition-colors"
              >
                Learn More
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 lg:py-24 bg-[#0b1220]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              StakeOne vs Traditional Brokers
            </h2>
            <p className="text-lg text-gray-400">
              See why StakeOne is the smarter choice for property ownership
            </p>
          </motion.div>

          <Card className="overflow-hidden bg-[#1a1f2e] border border-white/10">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                      Feature
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-[#00d09c]">
                      StakeOne
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-400">
                      Traditional Brokers
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <row.icon className="w-5 h-5 text-gray-400" />
                          <span className="font-medium">{row.feature}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        {row.stakeone === true ? (
                          <div className="flex justify-center">
                            <div className="w-6 h-6 bg-[#16a34a] rounded-full flex items-center justify-center">
                              <Check className="w-4 h-4 text-white" />
                            </div>
                          </div>
                        ) : (
                          <span className="text-[#00d09c] font-semibold">{row.stakeone}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {row.traditional === false ? (
                          <div className="flex justify-center">
                            <div className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center">
                              <X className="w-4 h-4 text-gray-400" />
                            </div>
                          </div>
                        ) : (
                          <span className="text-gray-400">{row.traditional}</span>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 lg:py-24 bg-[#1a1f2e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-gray-400">Simple, transparent, fast</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative"
              >
                <Card className="p-8 bg-[#0b1220] border border-white/10 h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-[#00d09c] rounded-xl flex items-center justify-center text-white font-bold text-lg">
                      {index + 1}
                    </div>
                    <div className="text-sm font-semibold text-[#00d09c] uppercase tracking-wide">
                      {step.step}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{step.description}</p>
                </Card>
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-[#00d09c]" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Inventory Toggle */}
      <section className="py-16 lg:py-24 bg-[#0b1220]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Available Properties</h2>
            <p className="text-lg text-gray-400 mb-8">
              Browse our exclusive inventory of premium properties
            </p>

            {/* Toggle Switch */}
            <div className="inline-flex items-center bg-[#1a1f2e] rounded-xl p-1">
              <button
                onClick={() => setInventoryType("off-plan")}
                className={`px-6 py-3 rounded-lg font-semibold transition-all relative ${
                  inventoryType === "off-plan"
                    ? "bg-[#00d09c] text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Off-plan
              </button>
              <button
                onClick={() => setInventoryType("ready")}
                className={`px-6 py-3 rounded-lg font-semibold transition-all relative ${
                  inventoryType === "ready"
                    ? "bg-[#00d09c] text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Ready
              </button>
            </div>
          </motion.div>

          {/* Inventory Content */}
          <motion.div
            key={inventoryType}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[1, 2, 3].map((item) => (
              <Card
                key={item}
                className="overflow-hidden bg-[#1a1f2e] border border-white/10"
              >
                <div className="h-48 bg-gradient-to-br from-gray-700 to-gray-800" />
                <div className="p-6">
                  <div className="mb-2">
                    <span className="px-3 py-1 bg-[#00d09c]/20 text-[#00d09c] rounded-lg text-xs font-semibold">
                      {inventoryType === "off-plan" ? "Off-plan" : "Ready"}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">
                    Premium Property {item}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">Dubai, UAE</p>
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div>
                      <div className="text-xs text-gray-500">Price</div>
                      <div className="text-lg font-bold">AED {item * 2}.5M</div>
                    </div>
                    <button className="px-4 py-2 bg-[#00d09c] text-white rounded-lg text-sm font-semibold hover:bg-[#00b88a] transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}

