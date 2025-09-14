"use client";

import { motion } from "framer-motion";
import { FaShieldAlt, FaTools, FaUserTie, FaCheckCircle } from "react-icons/fa";
import Image from "next/image";

export default function InstallationSection() {
  const features = [
    {
      icon: <FaCheckCircle />,
      text: "Free in-home water testing to match the right system to your needs"
    },
    {
      icon: <FaShieldAlt />,
      text: "Certified and insured technicians with years of experience"
    },
    {
      icon: <FaTools />,
      text: "Clean, professional installs with minimal disruption to your home"
    },
    {
      icon: <FaUserTie />,
      text: "Maintenance and service support after installation"
    }
  ];

  return (
    <section id="installation" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative rounded-2xl overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-cyan-200 rounded-full blur-2xl opacity-50"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-200 rounded-full blur-2xl opacity-50"></div>

              {/* Installation Image */}
              <div className="relative aspect-[4/3] bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl shadow-xl overflow-hidden">
                <Image
                  src="/images/Gemini_Generated_Image_hneinuhneinuhnei.png"
                  alt="Professional water system installation"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            {/* Section Badge */}
            <div className="inline-flex items-center gap-2 bg-cyan-100 text-cyan-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-6 text-xs sm:text-sm font-medium">
              <FaTools className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>Expert Installation</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              Professional Water System{" "}
              <span className="gradient-text">Installation</span>
            </h2>

            <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed">
              From single-unit RO systems to whole-house filtration, we handle
              everything from testing to installation.
            </p>

            {/* Features List */}
            <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4"
                >
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-1">
                    <span className="text-cyan-600 text-sm sm:text-lg">{feature.icon}</span>
                  </div>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{feature.text}</p>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-sm sm:text-base lg:text-lg shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto"
            >
              Schedule Your Installation
            </motion.button>

            {/* Stats */}
            <div className="mt-8 sm:mt-12 grid grid-cols-2 gap-4 sm:gap-6">
              <div className="text-center">
                <p className="text-2xl sm:text-3xl font-bold text-cyan-600">24hr</p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">Response Time</p>
              </div>
              <div className="text-center">
                <p className="text-2xl sm:text-3xl font-bold text-cyan-600">100%</p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">Satisfaction</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}