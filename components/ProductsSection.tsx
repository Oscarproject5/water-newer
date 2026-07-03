"use client";

import { motion } from "framer-motion";
import { FaTint, FaHome, FaFlask, FaWater } from "react-icons/fa";
import Image from "next/image";

const products = [
  {
    name: "Hydro-Spring Water Softener",
    icon: <FaTint className="w-8 h-8" />,
    image: "/water-softener.webp",
    description: "Removes calcium and magnesium to eliminate hard water. Protects plumbing, appliances, and improves water feel.",
    features: ["Ion Exchange Technology", "Smart Regeneration", "Low Salt Usage", "10-Year Warranty"],
    price: "Starting at $1,299",
    ctaText: "Request Hydro-Spring Installation",
    popular: false
  },
  {
    name: "IntelliClear 600 RO System",
    icon: <FaWater className="w-8 h-8" />,
    image: "/intelliclear-ro.webp",
    description: "Advanced reverse osmosis technology for pure, safe drinking water. Filters out chlorine, lead, bacteria, and other contaminants.",
    features: ["6-Stage Filtration", "NSF Certified", "Quick Change Filters", "Compact Design"],
    price: "Starting at $599",
    ctaText: "Get a Free IntelliClear Quote",
    popular: true
  },
  {
    name: "Alkaline Filter",
    icon: <FaFlask className="w-8 h-8" />,
    image: "/alkaline-filter.webp",
    description: "Adds essential minerals back into purified water. Balances pH for a healthier, refreshing taste.",
    features: ["pH Balancing", "Mineral Enhancement", "Better Hydration", "Easy Installation"],
    price: "Starting at $299",
    ctaText: "Upgrade Your Water with Alkaline",
    popular: false
  },
  {
    name: "Whole House System",
    icon: <FaHome className="w-8 h-8" />,
    image: "/whole-house-system.webp",
    description: "Filters every tap in the home. Delivers clean, soft water for drinking, bathing, and laundry.",
    features: ["Complete Coverage", "Sediment Removal", "Chlorine Reduction", "Scale Prevention"],
    price: "Starting at $2,499",
    ctaText: "Get Whole House Pricing",
    popular: false
  }
];

export default function ProductsSection() {
  return (
    <section id="products" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full mb-6 font-medium">
            <FaWater className="w-4 h-4" />
            <span>Our Solutions</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Professional Water Treatment{" "}
            <span className="gradient-text">Solutions</span>
          </h2>

          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            High-quality systems designed to solve your water problems.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className={`h-full rounded-2xl p-4 sm:p-6 transition-all duration-300 ${
                product.popular
                  ? 'bg-gradient-to-br from-cyan-50 to-blue-50 border-2 border-cyan-400 shadow-xl'
                  : 'bg-gray-50 border-2 border-transparent hover:border-cyan-200 hover:shadow-lg'
              }`}>
                {/* Popular Badge */}
                {product.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Product Image */}
                <div className="relative h-52 w-full mb-4 rounded-xl overflow-hidden bg-gradient-to-br from-gray-50 to-white shadow-inner">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain p-2"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    priority={product.popular}
                  />
                </div>

                {/* Product Name */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {product.name}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {product.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-cyan-500 mt-1">✓</span>
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>


                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300 ${
                    product.popular
                      ? 'bg-gradient-to-r from-cyan-500 to-cyan-600 text-white shadow-lg hover:shadow-xl'
                      : 'bg-white text-cyan-600 border-2 border-cyan-200 hover:bg-cyan-50'
                  }`}
                >
                  {product.ctaText}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Not sure which system is right for you?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Our water experts will test your water for free and recommend the perfect solution for your home and budget.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Get Free Water Testing
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}