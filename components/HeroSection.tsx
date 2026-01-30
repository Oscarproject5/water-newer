"use client";

import { motion } from "framer-motion";
import { FaDroplet, FaPhone } from "react-icons/fa6";
import WaterSlideshow from "./WaterSlideshow";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-x-hidden overflow-y-visible pt-16 pb-4">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 via-white to-blue-50"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-6 sm:py-8">
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-cyan-100 text-cyan-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-6 text-xs sm:text-sm font-medium"
            >
              <FaDroplet className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>Serving RGV Since 2010</span>
            </motion.div>

            {/* Headline */}
            <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-3 sm:mb-4 md:mb-6">
              Clean, Safe, and{" "}
              <span className="gradient-text">Great-Tasting</span> Water for
              Every Home
            </h1>

            {/* Subheadline */}
            <p className="text-sm xs:text-base sm:text-lg lg:text-xl text-gray-600 mb-4 sm:mb-6 lg:mb-8 leading-relaxed">
              Join 2,000+ RGV families who chose Love Water for cleaner, safer water.
              Free in-home testing reveals what&apos;s really in your McAllen tap water.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-sm sm:text-base lg:text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                Get Free Water Consultation
              </motion.button>

              <motion.a
                href="tel:956-579-1750"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-cyan-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-sm sm:text-base lg:text-lg shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-cyan-100 flex items-center justify-center gap-2"
              >
                <FaPhone className="w-4 h-4 sm:w-5 sm:h-5" />
                Call (956) 579-1750
              </motion.a>
            </div>

            {/* Trust Indicators */}
            <div className="mt-6 sm:mt-8 lg:mt-12 flex flex-wrap gap-4 xs:gap-6 sm:gap-8 justify-center lg:justify-start">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-cyan-100 rounded-full flex items-center justify-center">
                  <span className="text-cyan-600 font-bold text-sm sm:text-base">✓</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm sm:text-base">15 Years</p>
                  <p className="text-xs sm:text-sm text-gray-600">Experience</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-cyan-100 rounded-full flex items-center justify-center">
                  <span className="text-cyan-600 font-bold text-sm sm:text-base">✓</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm sm:text-base">Licensed</p>
                  <p className="text-xs sm:text-sm text-gray-600">& Insured</p>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative mt-6 sm:mt-8 lg:mt-0"
          >
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 sm:w-40 sm:h-40 bg-cyan-200 rounded-full blur-3xl opacity-50"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 sm:w-40 sm:h-40 bg-blue-200 rounded-full blur-3xl opacity-50"></div>

              {/* Main Image Container - Slideshow */}
              <WaterSlideshow />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 hidden sm:block"
      >
        <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );
}