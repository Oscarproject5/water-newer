"use client";

import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaShieldAlt, FaFlask, FaDollarSign, FaUsers } from "react-icons/fa";

const reasons = [
  {
    icon: <FaMapMarkerAlt className="w-6 h-6" />,
    title: "Locally Owned & Operated",
    description: "Proudly serving the Rio Grande Valley communities for over 15 years"
  },
  {
    icon: <FaShieldAlt className="w-6 h-6" />,
    title: "Licensed & Insured",
    description: "Fully certified technicians with comprehensive insurance coverage"
  },
  {
    icon: <FaFlask className="w-6 h-6" />,
    title: "Free Water Testing",
    description: "Professional water quality analysis at no cost to you"
  },
  {
    icon: <FaDollarSign className="w-6 h-6" />,
    title: "Affordable Financing",
    description: "Flexible payment options to fit any budget"
  },
  {
    icon: <FaUsers className="w-6 h-6" />,
    title: "Trusted by Families",
    description: "Over 2,000 satisfied customers across Texas"
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-cyan-100 text-cyan-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-6 text-xs sm:text-sm font-medium">
            <FaShieldAlt className="w-3 h-3 sm:w-4 sm:h-4" />
            <span>Why Choose Us</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            The <span className="gradient-text">Trusted Choice</span> for
            Water Solutions
          </h2>

          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            When you choose us, you're choosing quality, reliability, and a commitment to your family's health.
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:shadow-xl transition-all duration-300"
              >
                {reason.icon}
              </motion.div>
              <h3 className="font-bold text-gray-900 mb-2">{reason.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Additional Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fff' fill-opacity='1'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: '40px 40px'
            }}></div>
          </div>

          <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">
                Join Thousands of Satisfied Customers
              </h3>
              <p className="text-cyan-50 mb-6 leading-relaxed">
                Experience the difference of working with the Rio Grande Valley's most trusted water treatment experts. We're committed to providing your family with the cleanest, safest water possible.
              </p>
              <div className="flex flex-wrap gap-6">
                <div>
                  <p className="text-4xl font-bold">2,000+</p>
                  <p className="text-cyan-100">Happy Families</p>
                </div>
                <div>
                  <p className="text-4xl font-bold">15+</p>
                  <p className="text-cyan-100">Years Experience</p>
                </div>
                <div>
                  <p className="text-4xl font-bold">24/7</p>
                  <p className="text-cyan-100">Support Available</p>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 border border-white/30"
              >
                <div className="text-center">
                  <div className="text-5xl mb-4">⭐⭐⭐⭐⭐</div>
                  <p className="text-2xl font-bold mb-2">5.0 Average Rating</p>
                  <p className="text-cyan-100">Based on 200+ Reviews</p>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}