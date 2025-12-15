"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import { Check, Shield, Users, Plane, Briefcase, Home, Calculator } from "lucide-react";

export default function GoldenVisaPage() {
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);
  const [propertyValue, setPropertyValue] = useState<number>(2000000);
  const [traditionalCost, setTraditionalCost] = useState<number>(50000);
  const [stakeCost, setStakeCost] = useState<number>(20000);

  const benefits = [
    {
      icon: Shield,
      title: "10-Year Residency",
      description: "Long-term residency visa renewable for 10 years",
    },
    {
      icon: Users,
      title: "Family Sponsorship",
      description: "Sponsor spouse, children, and parents",
    },
    {
      icon: Plane,
      title: "Visa-Free Travel",
      description: "Access to multiple countries without visa requirements",
    },
    {
      icon: Briefcase,
      title: "Work & Business",
      description: "Full rights to work and establish businesses",
    },
    {
      icon: Home,
      title: "Property Ownership",
      description: "Own property worth AED 2M+ in Dubai",
    },
  ];

  const requirements = [
    {
      title: "Property Investment",
      content:
        "Invest in a property worth at least AED 2 million in Dubai. The property can be purchased through traditional means or through our platform.",
    },
    {
      title: "Valid Passport",
      content:
        "Must have a valid passport with at least 6 months validity remaining. Passport must be from an eligible country.",
    },
    {
      title: "Medical Fitness Certificate",
      content:
        "Complete a medical examination at an approved health center in the UAE. The certificate must be issued within 3 months of application.",
    },
    {
      title: "Health Insurance",
      content:
        "Obtain comprehensive health insurance coverage valid in the UAE for the duration of the visa.",
    },
    {
      title: "Clean Criminal Record",
      content:
        "Provide a police clearance certificate from your home country and any country where you have resided for more than 6 months in the past 5 years.",
    },
    {
      title: "Financial Stability",
      content:
        "Demonstrate financial stability through bank statements, income certificates, or other financial documentation as required by authorities.",
    },
  ];

  const savings = traditionalCost - stakeCost;

  return (
    <div className="min-h-screen bg-[#f9fafb] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-block px-4 py-2 bg-[#1e3a8a]/10 text-[#1e3a8a] rounded-full text-sm font-semibold mb-6">
              Official Information
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-[#0f172a] mb-6">
              10-Year Residency
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Secure your future in Dubai with the Golden Visa. Long-term residency through
              real estate investment with full family sponsorship rights.
            </p>
          </motion.div>
        </section>

        {/* Benefits Grid */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0f172a] mb-4">
              Key Benefits
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full">
                  <div className="w-12 h-12 bg-[#1e3a8a]/10 rounded-xl flex items-center justify-center mb-4">
                    <benefit.icon className="w-6 h-6 text-[#1e3a8a]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0f172a] mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Cost Calculator */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0f172a] mb-4">
              Cost Calculator
            </h2>
            <p className="text-gray-600">
              Compare traditional costs vs. Stake platform costs
            </p>
          </motion.div>

          <Card className="p-8 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Property Value (AED)
                  </label>
                  <input
                    type="number"
                    value={propertyValue}
                    onChange={(e) => {
                      const value = parseInt(e.target.value) || 2000000;
                      setPropertyValue(value);
                      setTraditionalCost(Math.round(value * 0.025));
                      setStakeCost(Math.round(value * 0.01));
                    }}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                  />
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="text-sm text-gray-600 mb-1">Traditional Cost</div>
                    <div className="text-2xl font-bold text-[#0f172a]">
                      AED {traditionalCost.toLocaleString()}
                    </div>
                  </div>
                  <div className="p-4 bg-[#1e3a8a]/5 rounded-xl border-2 border-[#1e3a8a]">
                    <div className="text-sm text-gray-600 mb-1">Stake Cost</div>
                    <div className="text-2xl font-bold text-[#1e3a8a]">
                      AED {stakeCost.toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="text-center">
                  <div className="text-sm text-gray-600 mb-2">You Save</div>
                  <div className="text-5xl font-bold text-[#16a34a] mb-2">
                    AED {savings.toLocaleString()}
                  </div>
                  <div className="text-lg text-gray-600">
                    {((savings / traditionalCost) * 100).toFixed(0)}% savings
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Eligibility Checklist */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0f172a] mb-4">
              Eligibility Requirements
            </h2>
            <p className="text-gray-600">
              Review the requirements for Golden Visa eligibility
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-4">
            {requirements.map((req, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden">
                  <button
                    onClick={() => setOpenAccordion(openAccordion === index ? null : index)}
                    className="w-full p-6 flex items-center justify-between text-left"
                    aria-expanded={openAccordion === index}
                  >
                    <div className="flex items-center gap-4">
                      <motion.div
                        animate={{
                          rotate: openAccordion === index ? 0 : -90,
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        <Check className="w-6 h-6 text-[#16a34a]" />
                      </motion.div>
                      <span className="text-lg font-semibold text-[#0f172a]">
                        {req.title}
                      </span>
                    </div>
                    <motion.div
                      animate={{
                        rotate: openAccordion === index ? 180 : 0,
                      }}
                      transition={{ duration: 0.2 }}
                      className="text-[#1e3a8a]"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </motion.div>
                  </button>
                  <motion.div
                    initial={false}
                    animate={{
                      height: openAccordion === index ? "auto" : 0,
                      opacity: openAccordion === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-gray-600">{req.content}</div>
                  </motion.div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

