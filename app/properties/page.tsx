"use client";

import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import Card from "@/components/ui/Card";
import { Map, List, TrendingUp, Users, Calendar } from "lucide-react";

interface Property {
  id: number;
  name: string;
  location: string;
  price: string;
  annualizedReturn: number;
  yieldPercent: number;
  appreciationPercent: number;
  fundingProgress: number;
  fundedDate?: string;
  investorsCount?: number;
  status: "Available" | "Funded";
  badges: string[];
  image: string;
}

const properties: Property[] = [
  {
    id: 1,
    name: "Dubai Marina Tower",
    location: "Dubai Marina",
    price: "AED 2.5M",
    annualizedReturn: 10.34,
    yieldPercent: 8.5,
    appreciationPercent: 12.3,
    fundingProgress: 100,
    fundedDate: "2024-01-15",
    investorsCount: 245,
    status: "Funded",
    badges: ["Rented", "Smart"],
    image: "/api/placeholder/600/400",
  },
  {
    id: 2,
    name: "Downtown Luxury Residences",
    location: "Downtown Dubai",
    price: "AED 3.2M",
    annualizedReturn: 11.2,
    yieldPercent: 9.2,
    appreciationPercent: 15.1,
    fundingProgress: 75,
    status: "Available",
    badges: ["Premium"],
    image: "/api/placeholder/600/400",
  },
  {
    id: 3,
    name: "Business Bay Office Complex",
    location: "Business Bay",
    price: "AED 4.8M",
    annualizedReturn: 9.8,
    yieldPercent: 7.5,
    appreciationPercent: 11.2,
    fundingProgress: 45,
    status: "Available",
    badges: ["Commercial"],
    image: "/api/placeholder/600/400",
  },
  {
    id: 4,
    name: "Palm Jumeirah Villa",
    location: "Palm Jumeirah",
    price: "AED 8.5M",
    annualizedReturn: 12.5,
    yieldPercent: 10.1,
    appreciationPercent: 18.5,
    fundingProgress: 100,
    fundedDate: "2024-02-20",
    investorsCount: 180,
    status: "Funded",
    badges: ["Luxury", "Beachfront"],
    image: "/api/placeholder/600/400",
  },
  {
    id: 5,
    name: "JBR Waterfront",
    location: "JBR",
    price: "AED 1.8M",
    annualizedReturn: 9.5,
    yieldPercent: 7.8,
    appreciationPercent: 10.2,
    fundingProgress: 60,
    status: "Available",
    badges: ["Waterfront"],
    image: "/api/placeholder/600/400",
  },
  {
    id: 6,
    name: "DIFC Financial District",
    location: "DIFC",
    price: "AED 5.5M",
    annualizedReturn: 10.8,
    yieldPercent: 8.9,
    appreciationPercent: 13.5,
    fundingProgress: 90,
    status: "Available",
    badges: ["Commercial", "Prime"],
    image: "/api/placeholder/600/400",
  },
];

export default function PropertiesPage() {
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [selectedLocation, setSelectedLocation] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  const locations = ["All", "Dubai Marina", "Downtown Dubai", "Business Bay", "Palm Jumeirah", "JBR", "DIFC"];
  const statuses = ["All", "Available", "Funded"];

  const filteredProperties = properties.filter((property) => {
    const locationMatch = selectedLocation === "All" || property.location === selectedLocation;
    const statusMatch = selectedStatus === "All" || property.status === selectedStatus;
    return locationMatch && statusMatch;
  });

  return (
    <div className="min-h-screen pt-24 pb-16 bg-[#f9fafb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl lg:text-5xl font-bold text-[#0f172a] mb-4">
            Properties
          </h1>
          <p className="text-lg text-gray-600">
            Browse investment opportunities in Dubai and Saudi Arabia
          </p>
        </motion.div>

        {/* Sticky Filter Bar */}
        <div className="sticky top-20 z-40 bg-white rounded-2xl shadow-sm p-4 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-4 flex-1">
              {/* Location Filter */}
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">Location:</label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#00d09c]"
                >
                  {locations.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">Status:</label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#00d09c]"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-2 bg-[#f9fafb] rounded-xl p-1">
              <button
                onClick={() => setViewMode("list")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  viewMode === "list"
                    ? "bg-white text-[#0f172a] shadow-sm"
                    : "text-gray-600 hover:text-[#0f172a]"
                }`}
              >
                <List className="w-4 h-4 inline mr-2" />
                List
              </button>
              <button
                onClick={() => setViewMode("map")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  viewMode === "map"
                    ? "bg-white text-[#0f172a] shadow-sm"
                    : "text-gray-600 hover:text-[#0f172a]"
                }`}
              >
                <Map className="w-4 h-4 inline mr-2" />
                Map
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        {viewMode === "list" ? (
          <LayoutGroup>
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredProperties.map((property, index) => (
                  <motion.div
                    key={property.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Card className="overflow-hidden h-full">
                      {/* Image Header */}
                      <div className="relative h-48 bg-gradient-to-br from-gray-200 to-gray-300">
                        <div className="absolute top-4 left-4 flex gap-2">
                          {property.badges.map((badge, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-xs font-semibold text-[#0f172a]"
                            >
                              {badge}
                            </span>
                          ))}
                        </div>
                        <div className="absolute top-4 right-4">
                          <span
                            className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                              property.status === "Funded"
                                ? "bg-[#16a34a] text-white"
                                : "bg-[#00d09c] text-white"
                            }`}
                          >
                            {property.status}
                          </span>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-[#0f172a] mb-1">
                          {property.name}
                        </h3>
                        <p className="text-sm text-gray-600 mb-4">{property.location}</p>

                        <div className="mb-4">
                          <div className="flex items-baseline gap-2 mb-2">
                            <span className="text-2xl font-bold text-[#0f172a]">
                              {property.price}
                            </span>
                          </div>
                          <div className="text-2xl font-bold text-[#16a34a] mb-1">
                            {property.annualizedReturn}%
                          </div>
                          <div className="text-xs text-gray-500">Annualized Return</div>
                        </div>

                        {/* Funding Progress */}
                        <div className="mb-4">
                          <div className="flex justify-between text-xs text-gray-600 mb-1">
                            <span>Funding Progress</span>
                            <span>{property.fundingProgress}%</span>
                          </div>
                          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${property.fundingProgress}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: 0.2 }}
                              className="h-full bg-[#00d09c] rounded-full"
                            />
                          </div>
                        </div>

                        {/* Footer Info */}
                        <div className="pt-4 border-t flex items-center justify-between text-sm text-gray-600">
                          {property.status === "Funded" && property.fundedDate ? (
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              <span>Funded {new Date(property.fundedDate).toLocaleDateString()}</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-2">
                              <Users className="w-4 h-4" />
                              <span>{property.investorsCount || 0} Investors</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </LayoutGroup>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-sm p-8 h-[600px] flex items-center justify-center"
          >
            <div className="text-center">
              <Map className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">Map view coming soon</p>
              <p className="text-sm text-gray-500">
                Map integration with property pins will be available in a future update
              </p>
            </div>
          </motion.div>
        )}

        {filteredProperties.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-lg text-gray-600">No properties match your filters.</p>
            <button
              onClick={() => {
                setSelectedLocation("All");
                setSelectedStatus("All");
              }}
              className="mt-4 text-[#00d09c] hover:underline"
            >
              Clear filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

