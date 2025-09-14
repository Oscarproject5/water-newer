"use client";

import { motion } from "framer-motion";
import { FaFlask, FaClipboardCheck, FaTools, FaTint } from "react-icons/fa";

const steps = [
  {
    number: "01",
    icon: <FaFlask className="w-8 h-8" />,
    title: "Test Your Water",
    description: "We perform a comprehensive water quality analysis to identify specific issues and contaminants."
  },
  {
    number: "02",
    icon: <FaClipboardCheck className="w-8 h-8" />,
    title: "Choose Your System",
    description: "Our experts recommend the perfect solution based on your water test results and budget."
  },
  {
    number: "03",
    icon: <FaTools className="w-8 h-8" />,
    title: "Professional Install",
    description: "Our certified technicians install your system with minimal disruption to your home."
  },
  {
    number: "04",
    icon: <FaTint className="w-8 h-8" />,
    title: "Enjoy Clean Water",
    description: "Start enjoying pure, clean water throughout your home with ongoing support and maintenance."
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-cyan-100 text-cyan-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-6 text-xs sm:text-sm font-medium">
            <FaClipboardCheck className="w-3 h-3 sm:w-4 sm:h-4" />
            <span>Simple Process</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            How It <span className="gradient-text">Works</span>
          </h2>

          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            Getting clean water for your home is easier than you think. Follow our simple 4-step process.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-4 sm:p-6 text-center relative z-10">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white text-sm font-bold px-3 py-1 rounded-full">
                      STEP {step.number}
                    </span>
                  </div>

                  {/* Icon Container */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-24 h-24 mx-auto mb-4 mt-4 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-2xl flex items-center justify-center text-cyan-600 shadow-lg"
                  >
                    {step.icon}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Arrow - Desktop Only */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-cyan-400 text-2xl"
                      >
                        →
                      </motion.div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-cyan-50 via-white to-blue-50 rounded-3xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Take the first step towards cleaner, healthier water for your family. Schedule your free water test today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-sm sm:text-base lg:text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Schedule Free Water Test
              </motion.button>
              <motion.a
                href="tel:956-579-1750"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-cyan-600 px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-cyan-100"
              >
                Call (956) 579-1750
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}