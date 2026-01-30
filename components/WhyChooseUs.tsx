"use client";

import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaCertificate,
  FaHandshake,
  FaAward,
  FaClock,
  FaUserTie
} from "react-icons/fa";

const features = [
  {
    icon: <FaCertificate className="w-8 h-8" />,
    title: "Certified Professionals",
    description: "Licensed and trained technicians with industry certifications",
    highlight: "100% Certified"
  },
  {
    icon: <FaShieldAlt className="w-8 h-8" />,
    title: "Quality Guarantee",
    description: "Industry-leading warranties and satisfaction guarantees",
    highlight: "Lifetime Warranty"
  },
  {
    icon: <FaHandshake className="w-8 h-8" />,
    title: "Local & Trusted",
    description: "Family-owned business serving the RGV since 2009",
    highlight: "15+ Years"
  },
  {
    icon: <FaAward className="w-8 h-8" />,
    title: "Award Winning Service",
    description: "Recognized for excellence in customer satisfaction",
    highlight: "5-Star Rated"
  },
  {
    icon: <FaClock className="w-8 h-8" />,
    title: "24/7 Support",
    description: "Emergency service and support when you need it most",
    highlight: "Always Available"
  },
  {
    icon: <FaUserTie className="w-8 h-8" />,
    title: "Expert Consultation",
    description: "Free water analysis and personalized recommendations",
    highlight: "Free Testing"
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-cyan-600">RGV Water</span>?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We&apos;re committed to providing the Rio Grande Valley with premium water solutions and exceptional service
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                {/* Icon */}
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 text-white group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {feature.description}
                </p>

                {/* Highlight Badge */}
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-50 text-cyan-700 text-sm font-semibold">
                  {feature.highlight}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-cyan-600 to-blue-700 rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Experience the Difference?
            </h3>
            <p className="text-lg mb-8 text-cyan-50 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust us with their water quality needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-cyan-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Get Free Water Test
              </motion.button>
              <motion.a
                href="tel:9565791750"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors inline-flex items-center justify-center cursor-pointer"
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