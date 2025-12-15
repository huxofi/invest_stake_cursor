"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import AnimatedCounter from "@/components/AnimatedCounter";
import Marquee from "@/components/Marquee";
import Card from "@/components/ui/Card";
import { ArrowRight, TrendingUp, DollarSign, Home as HomeIcon, Users } from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      label: "Browse",
      title: "Browse Properties",
      description: "Explore a curated selection of premium real estate opportunities in Dubai and Saudi Arabia.",
      icon: HomeIcon,
    },
    {
      label: "Invest",
      title: "Invest with Confidence",
      description: "Start investing with as little as AED 500. Fractional ownership made simple and transparent.",
      icon: DollarSign,
    },
    {
      label: "Earn",
      title: "Earn Monthly Rental Income",
      description: "Receive regular rental income distributions directly to your account. Track your returns in real-time.",
      icon: TrendingUp,
    },
    {
      label: "Sell",
      title: "Sell When Ready",
      description: "Liquidate your investments anytime through our secondary market. Full transparency on pricing.",
      icon: ArrowRight,
    },
  ];

  const properties = [
    {
      name: "Dubai Marina Tower",
      location: "Dubai Marina",
      yield: "8.5%",
      appreciation: "12.3%",
      status: "Funded",
      image: "/api/placeholder/400/300",
    },
    {
      name: "Downtown Luxury",
      location: "Downtown Dubai",
      yield: "9.2%",
      appreciation: "15.1%",
      status: "Available",
      image: "/api/placeholder/400/300",
    },
    {
      name: "Riyadh Business District",
      location: "Riyadh",
      yield: "10.1%",
      appreciation: "18.5%",
      status: "Funded",
      image: "/api/placeholder/400/300",
    },
  ];

  const testimonials = [
    {
      name: "Ahmed Al-Mansoori",
      country: "UAE",
      quote: "The returns have been consistent and the platform is incredibly user-friendly.",
      avatar: "/api/placeholder/64/64",
    },
    {
      name: "Sarah Johnson",
      country: "UK",
      quote: "Finally, a way to invest in Dubai real estate without the traditional barriers.",
      avatar: "/api/placeholder/64/64",
    },
    {
      name: "Mohammed Hassan",
      country: "Saudi Arabia",
      quote: "The Saudi properties have exceeded my expectations. Great platform!",
      avatar: "/api/placeholder/64/64",
    },
  ];

  const featuredIn = [
    "Featured in Bloomberg",
    "Featured in Forbes",
    "Featured in Financial Times",
    "Regulated by DFSA",
    "Regulated by CMA",
  ];

  return (
    <div className="min-h-screen" style={{ minHeight: "100vh", backgroundColor: "#ffffff" }}>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-to-b from-white to-[#f9fafb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0f172a] mb-6 leading-tight">
                Invest in Dubai and Saudi Arabia Real Estate
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-8">
                10.1% average returns. Fractional ownership. Monthly income.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  variant="primary"
                  onClick={() => {
                    // Analytics: Download App click
                    console.log("Download App clicked");
                  }}
                >
                  Download App
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    // Analytics: Sign Up click
                    console.log("Sign Up clicked");
                  }}
                >
                  Sign Up
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-[#00d09c] to-[#00b88a] rounded-3xl p-8 shadow-2xl">
                <div className="bg-white rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Portfolio Value</span>
                    <span className="text-xs text-[#00d09c] font-semibold">+12.3%</span>
                  </div>
                  <div className="text-3xl font-bold text-[#0f172a]">AED 125,450</div>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div>
                      <div className="text-xs text-gray-500">Monthly Income</div>
                      <div className="text-lg font-semibold text-[#00d09c]">AED 1,245</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Properties</div>
                      <div className="text-lg font-semibold">8</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="bg-white border-y">
        <Marquee items={featuredIn} direction="left" speed={30} />
      </section>

      {/* Live Stats Dashboard */}
      <section className="py-16 lg:py-24 bg-[#f9fafb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="text-4xl lg:text-5xl font-bold text-[#0f172a] mb-2">
                <AnimatedCounter value={500} suffix="K+" />
              </div>
              <div className="text-lg text-gray-600">Users</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center"
            >
              <div className="text-4xl lg:text-5xl font-bold text-[#0f172a] mb-2">
                AED <AnimatedCounter value={1.3} suffix="B+" decimals={1} />
              </div>
              <div className="text-lg text-gray-600">Transactions</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <div className="text-4xl lg:text-5xl font-bold text-[#0f172a] mb-2">
                <AnimatedCounter value={120} suffix="+" />
              </div>
              <div className="text-lg text-gray-600">User Nationalities</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Loop - How it Works */}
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
              How It Works
            </h2>
            <p className="text-lg text-gray-600">
              Simple steps to start investing in premium real estate
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {tabs.map((tab, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  activeTab === index
                    ? "bg-[#00d09c] text-white shadow-lg"
                    : "bg-[#f9fafb] text-gray-700 hover:bg-gray-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="max-w-4xl mx-auto"
          >
            <Card className="p-8 lg:p-12">
              <div className="flex flex-col lg:flex-row items-center gap-8">
                <div className="flex-1">
                  <div className="w-16 h-16 bg-[#00d09c]/10 rounded-2xl flex items-center justify-center mb-6">
                    {(() => {
                      const IconComponent = tabs[activeTab].icon;
                      return IconComponent ? <IconComponent className="w-8 h-8 text-[#00d09c]" /> : null;
                    })()}
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-[#0f172a] mb-4">
                    {tabs[activeTab].title}
                  </h3>
                  <p className="text-lg text-gray-600">{tabs[activeTab].description}</p>
                </div>
                <div className="flex-1">
                  <div className="bg-gradient-to-br from-[#00d09c] to-[#00b88a] rounded-2xl p-8 h-64 flex items-center justify-center">
                    <div className="text-white text-center">
                      <div className="text-4xl font-bold mb-2">{tabs[activeTab].label}</div>
                      <div className="text-sm opacity-90">Step {activeTab + 1} of 4</div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Property Teaser Slider */}
      <section className="py-16 lg:py-24 bg-[#f9fafb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0f172a] mb-4">
              Featured Properties
            </h2>
            <p className="text-lg text-gray-600">
              Explore our curated selection of investment opportunities
            </p>
          </motion.div>

          <div className="overflow-x-auto pb-4 -mx-4 px-4">
            <div className="flex gap-6 min-w-max">
              {properties.map((property, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="w-80 flex-shrink-0"
                >
                  <Card className="overflow-hidden">
                    <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 relative">
                      <div className="absolute top-4 right-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            property.status === "Funded"
                              ? "bg-[#16a34a] text-white"
                              : "bg-[#00d09c] text-white"
                          }`}
                        >
                          {property.status}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-[#0f172a] mb-2">
                        {property.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">{property.location}</p>
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <div className="text-xs text-gray-500 mb-1">Yield</div>
                          <div className="text-lg font-bold text-[#16a34a]">
                            {property.yield}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500 mb-1">Appreciation</div>
                          <div className="text-lg font-bold text-[#16a34a]">
                            {property.appreciation}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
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
              What Our Investors Say
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#00d09c] to-[#00b88a] rounded-full mr-4"></div>
                    <div>
                      <div className="font-semibold text-[#0f172a]">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.country}</div>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed">"{testimonial.quote}"</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
