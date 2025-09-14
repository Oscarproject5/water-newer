"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-cyan-600 hover:text-cyan-700 mb-8 transition-colors"
          >
            <FaArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>

          <div className="prose prose-lg max-w-none text-gray-600">
            <p className="text-sm text-gray-500 mb-6">Effective Date: January 1, 2024</p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Agreement to Terms</h2>
              <p className="mb-4">
                By accessing or using Love Water's services ("Services"), you agree to be bound by these Terms of Service ("Terms"). If you disagree with any part of these terms, you may not access our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Services Description</h2>
              <p className="mb-4">Love Water provides:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Water quality testing and analysis</li>
                <li>Water treatment system sales and installation</li>
                <li>Maintenance and repair services</li>
                <li>Consultation and customer support</li>
              </ul>
              <p className="mb-4">
                Services are available in the Rio Grande Valley area. We reserve the right to modify or discontinue services at any time.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Customer Responsibilities</h2>
              <p className="mb-4">You agree to:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Provide accurate and complete information</li>
                <li>Maintain safe access to installation areas</li>
                <li>Follow maintenance guidelines for installed systems</li>
                <li>Pay for services in accordance with agreed terms</li>
                <li>Notify us promptly of any issues or concerns</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Pricing and Payment</h2>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Prices are subject to change with notice</li>
                <li>Quotes are valid for 30 days unless otherwise specified</li>
                <li>Payment is due upon completion of installation or service</li>
                <li>We accept cash, check, and major credit cards</li>
                <li>Financing options may be available for qualified customers</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Warranties and Guarantees</h2>
              <p className="mb-4">
                <strong>Product Warranties:</strong> All equipment comes with manufacturer warranties. Warranty terms vary by product and will be provided at the time of purchase.
              </p>
              <p className="mb-4">
                <strong>Installation Guarantee:</strong> We guarantee our installation work for one year from the date of installation. This covers workmanship but not equipment defects or issues arising from misuse.
              </p>
              <p className="mb-4">
                <strong>Satisfaction Guarantee:</strong> We strive for 100% customer satisfaction. If you're not satisfied with our service, please contact us within 30 days to discuss resolution options.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Limitations of Liability</h2>
              <p className="mb-4">
                To the maximum extent permitted by law, Love Water shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, use, or other intangible losses.
              </p>
              <p className="mb-4">
                Our total liability shall not exceed the amount paid by you for the specific service that gave rise to the claim.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Indemnification</h2>
              <p className="mb-4">
                You agree to indemnify and hold Love Water harmless from any claims, losses, damages, liabilities, and expenses arising from your use of our services or violation of these Terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Cancellation and Refunds</h2>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Service appointments may be cancelled up to 24 hours in advance without penalty</li>
                <li>Custom orders may be subject to restocking fees if cancelled</li>
                <li>Installation deposits are non-refundable once work has begun</li>
                <li>Refund requests must be made within 30 days of service</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Intellectual Property</h2>
              <p className="mb-4">
                All content on our website and materials, including text, graphics, logos, and images, are the property of Love Water and protected by copyright and trademark laws. You may not use our intellectual property without written permission.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Dispute Resolution</h2>
              <p className="mb-4">
                Any disputes arising from these Terms or our services shall be resolved through good faith negotiation. If negotiation fails, disputes shall be resolved through binding arbitration in accordance with Texas law.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Governing Law</h2>
              <p className="mb-4">
                These Terms shall be governed by and construed in accordance with the laws of the State of Texas, without regard to its conflict of law provisions.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">12. Changes to Terms</h2>
              <p className="mb-4">
                We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting to our website. Your continued use of our services constitutes acceptance of the updated Terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">13. Contact Information</h2>
              <p className="mb-4">
                For questions about these Terms of Service, please contact us:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="font-semibold">Love Water</p>
                <p>123 Water St.</p>
                <p>Brownsville, TX 78520</p>
                <p>Phone: (956) 579-1750</p>
                <p>Email: info@rgvwater.com</p>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}