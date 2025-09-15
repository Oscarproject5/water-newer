"use client";

import { motion } from "framer-motion";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    product: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    // Web3Forms Access Key from environment variable
    const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY_HERE";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Water System Inquiry from ${formData.name}`,
          from_name: "RGV Water Website",
          ...formData,
          // Add any additional fields
          botcheck: false, // Honeypot field for spam protection
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus({
          type: 'success',
          message: "Thank you for your interest! We'll contact you within 24 hours."
        });
        // Reset form
        setFormData({
          name: "",
          phone: "",
          email: "",
          address: "",
          product: "",
          message: ""
        });
      } else {
        throw new Error(result.message || 'Form submission failed');
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: "Sorry, there was an error submitting your form. Please try again or call us directly."
      });
      console.error("Form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-20 bg-white">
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
            <FaPhone className="w-3 h-3 sm:w-4 sm:h-4" />
            <span>Get In Touch</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Get Your <span className="gradient-text">Free Water Quality</span> Consultation
          </h2>

          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            Take the first step towards cleaner, healthier water. Fill out the form below or give us a call.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-gray-50 rounded-2xl p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Request Your Free Quote</h3>

              {/* Status Messages */}
              {submitStatus.type && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mb-4 p-4 rounded-lg ${
                    submitStatus.type === 'success'
                      ? 'bg-green-100 text-green-700 border border-green-200'
                      : 'bg-red-100 text-red-700 border border-red-200'
                  }`}
                >
                  {submitStatus.message}
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot field for spam protection (hidden) */}
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  style={{ display: 'none' }}
                />

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all"
                      placeholder="John Doe"
                      disabled={isSubmitting}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all"
                      placeholder="(956) 579-1750"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all"
                    placeholder="john@example.com"
                    disabled={isSubmitting}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Service Address *
                  </label>
                  <input
                    type="text"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all"
                    placeholder="123 Main St, Brownsville, TX"
                    disabled={isSubmitting}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product of Interest
                  </label>
                  <select
                    name="product"
                    value={formData.product}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all"
                    disabled={isSubmitting}
                  >
                    <option value="">Select a product...</option>
                    <option value="hydro-spring">Hydro-Spring Water Softener</option>
                    <option value="intelliclear">IntelliClear 600 RO System</option>
                    <option value="alkaline">Alkaline Filter</option>
                    <option value="whole-house">Whole House System</option>
                    <option value="not-sure">Not Sure - Need Consultation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all"
                    placeholder="Tell us about your water concerns..."
                    disabled={isSubmitting}
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  disabled={isSubmitting}
                  className={`w-full bg-gradient-to-r from-cyan-500 to-cyan-600 text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-lg transition-all duration-300 ${
                    isSubmitting
                      ? 'opacity-70 cursor-not-allowed'
                      : 'hover:shadow-xl cursor-pointer'
                  }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting...
                    </span>
                  ) : (
                    'Get My Free Consultation'
                  )}
                </motion.button>

                <p className="text-sm text-gray-600 text-center mt-4">
                  * Required fields. We respect your privacy and will never share your information.
                </p>
              </form>
            </div>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Quick Contact Info */}
            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Call Now for Free Testing</h3>

              <div className="space-y-4">
                <a href="tel:956-579-1750" className="flex items-center gap-4 hover:opacity-90 transition-opacity">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <FaPhone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-lg">(956) 579-1750</p>
                    <p className="text-cyan-100 text-sm">Available 24/7 for emergencies</p>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <FaEnvelope className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold">info@rgvwater.com</p>
                    <p className="text-cyan-100 text-sm">We reply within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <FaClock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold">Business Hours</p>
                    <p className="text-cyan-100 text-sm">Mon-Fri: 8AM-6PM, Sat: 9AM-4PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Areas */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                <FaMapMarkerAlt className="inline-block mr-2 text-cyan-500" />
                Service Areas
              </h3>

              <div className="grid grid-cols-2 gap-3">
                {[
                  "Brownsville",
                  "McAllen",
                  "Harlingen",
                  "Edinburg",
                  "Mission",
                  "Pharr",
                  "San Benito",
                  "Weslaco",
                  "Mercedes",
                  "La Feria",
                  "Los Fresnos",
                  "Port Isabel"
                ].map((city) => (
                  <div key={city} className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-cyan-500 rounded-full"></span>
                    <span className="text-gray-700">{city}</span>
                  </div>
                ))}
              </div>

              <p className="text-sm text-gray-600 mt-4">
                * We service the entire Rio Grande Valley and surrounding areas
              </p>
            </div>

            {/* Why Choose Us */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-cyan-200">
              <h4 className="text-xl font-bold text-gray-900 mb-4">
                Why Choose RGV Water Solutions?
              </h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-cyan-500 mt-1">✓</span>
                  <p className="text-gray-600">Free water quality testing & consultation</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-cyan-500 mt-1">✓</span>
                  <p className="text-gray-600">Licensed & insured professionals</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-cyan-500 mt-1">✓</span>
                  <p className="text-gray-600">Same-day emergency service available</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-cyan-500 mt-1">✓</span>
                  <p className="text-gray-600">Competitive pricing with financing options</p>
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}