"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Card from "@/components/ui/Card";
import { TrendingUp, Building2, Wrench, DollarSign } from "lucide-react";

export default function SaudiArabiaPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const fundTypes = [
    {
      title: "Income",
      description: "Steady monthly rental income from completed properties. Lower risk, consistent returns.",
      returnType: "Income-focused",
      risk: "Low",
      icon: DollarSign,
      color: "from-[#10b981] to-[#059669]",
    },
    {
      title: "Development",
      description: "Capital appreciation from properties under development. Higher growth potential.",
      returnType: "Growth-focused",
      risk: "Medium",
      icon: Building2,
      color: "from-[#10b981] to-[#047857]",
    },
    {
      title: "Fix n' Lease",
      description: "Value-add opportunities through renovation and repositioning. Active management approach.",
      returnType: "Value-add",
      risk: "Medium-High",
      icon: Wrench,
      color: "from-[#10b981] to-[#065f46]",
    },
  ];

  const partners = [
    "Saudi Aramco",
    "Mubadala",
    "PIF",
    "NEOM",
    "Red Sea Global",
    "ROSHN",
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Parallax */}
      <section
        ref={heroRef}
        className="relative h-[70vh] min-h-[500px] overflow-hidden"
      >
        <motion.div
          style={{ y, opacity }}
          className="absolute inset-0 bg-gradient-to-br from-[#10b981] via-[#059669] to-[#047857]"
        >
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 bg-[url('/api/placeholder/1920/1080')] bg-cover bg-center opacity-30" />
        </motion.div>
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6">
                Vision 2030
              </h1>
              <p className="text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
                Invest in Saudi Arabia's transformative real estate market. Be part of the
                Kingdom's ambitious growth story with regulated, transparent investment
                opportunities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white text-[#10b981] rounded-xl font-semibold text-lg hover:bg-gray-100 transition-colors"
                >
                  Explore Funds
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-semibold text-lg hover:bg-white/10 transition-colors"
                >
                  Learn More
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Educational Cards: Funds vs Properties */}
      <section className="py-16 lg:py-24 bg-[#f9fafb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0f172a] mb-4">
              Funds vs Properties
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Understand the difference between fund-based and direct property investments
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="p-8 h-full">
                <div className="w-16 h-16 bg-[#10b981]/10 rounded-2xl flex items-center justify-center mb-6">
                  <Building2 className="w-8 h-8 text-[#10b981]" />
                </div>
                <h3 className="text-2xl font-bold text-[#0f172a] mb-4">What is a Fund?</h3>
                <p className="text-gray-600 mb-4">
                  A real estate fund pools capital from multiple investors to acquire and manage
                  a portfolio of properties. You own shares in the fund, not individual
                  properties.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-[#10b981] mr-2">✓</span>
                    <span>Diversification across multiple assets</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#10b981] mr-2">✓</span>
                    <span>Professional management</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#10b981] mr-2">✓</span>
                    <span>Lower minimum investment</span>
                  </li>
                </ul>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="p-8 h-full">
                <div className="w-16 h-16 bg-[#00d09c]/10 rounded-2xl flex items-center justify-center mb-6">
                  <TrendingUp className="w-8 h-8 text-[#00d09c]" />
                </div>
                <h3 className="text-2xl font-bold text-[#0f172a] mb-4">
                  What is a Property Investment?
                </h3>
                <p className="text-gray-600 mb-4">
                  Direct fractional ownership of specific properties. You own a share of
                  individual assets with transparent tracking and direct returns.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-[#00d09c] mr-2">✓</span>
                    <span>Ownership of specific assets</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00d09c] mr-2">✓</span>
                    <span>Transparent property details</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00d09c] mr-2">✓</span>
                    <span>Direct rental income</span>
                  </li>
                </ul>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Fund Types Module */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0f172a] mb-4">
              Fund Types
            </h2>
            <p className="text-lg text-gray-600">
              Choose the investment strategy that aligns with your goals
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {fundTypes.map((fund, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <Card className="p-8 h-full">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${fund.color} rounded-2xl flex items-center justify-center mb-6`}
                  >
                    <fund.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0f172a] mb-3">{fund.title}</h3>
                  <p className="text-gray-600 mb-4">{fund.description}</p>
                  <div className="space-y-2 pt-4 border-t">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Return Type:</span>
                      <span className="font-semibold text-[#0f172a]">{fund.returnType}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Risk Level:</span>
                      <span className="font-semibold text-[#0f172a]">{fund.risk}</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Grid */}
      <section className="py-16 lg:py-24 bg-[#f9fafb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0f172a] mb-4">
              Trusted Partners
            </h2>
            <p className="text-lg text-gray-600">
              Working with leading organizations in Saudi Arabia
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 flex items-center justify-center h-24 shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="text-sm font-semibold text-gray-700 text-center">
                  {partner}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

