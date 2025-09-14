"use client";

import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram } from "react-icons/fa";
import { FaDroplet, FaXTwitter } from "react-icons/fa6";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-8 sm:py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/images/image copy 7.png"
                alt="Love Water - Clean Water for Everyone"
                width={45}
                height={45}
                className="w-10 h-10 sm:w-11 sm:h-11"
              />
              <div>
                <span className="text-lg sm:text-xl font-bold">Love Water</span>
                <p className="text-[10px] sm:text-xs text-gray-400">Clean Water for Everyone</p>
              </div>
            </div>
            <p className="text-sm sm:text-base text-gray-400 mb-4">
              Your trusted water treatment experts serving the Rio Grande Valley since 2010.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#products" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Our Products
                </Link>
              </li>
              <li>
                <Link href="#installation" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Installation Services
                </Link>
              </li>
              <li>
                <Link href="#testimonials" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Customer Reviews
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Get Free Quote
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Maintenance Plans
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Warranty Info
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Service Areas</h3>
            <ul className="space-y-2 text-sm sm:text-base text-gray-400">
              <li>Brownsville</li>
              <li>McAllen</li>
              <li>Harlingen</li>
              <li>Edinburg</li>
              <li>Mission</li>
              <li>Pharr</li>
              <li className="text-cyan-400">+ All RGV Areas</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Get In Touch</h3>
            <div className="space-y-3">
              <a href="tel:956-579-1750" className="flex items-center gap-3 text-gray-400 hover:text-cyan-400 transition-colors">
                <FaPhone className="w-4 h-4" />
                <span>(956) 579-1750</span>
              </a>
              <a href="mailto:info@rgvwater.com" className="flex items-center gap-3 text-gray-400 hover:text-cyan-400 transition-colors">
                <FaEnvelope className="w-4 h-4" />
                <span>info@rgvwater.com</span>
              </a>
              <div className="flex items-start gap-3 text-gray-400">
                <FaMapMarkerAlt className="w-4 h-4 mt-1" />
                <span>
                  123 Water St.<br />
                  Brownsville, TX 78520
                </span>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-cyan-600 transition-colors"
                aria-label="Facebook"
              >
                <FaFacebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-cyan-600 transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-cyan-600 transition-colors"
                aria-label="Twitter"
              >
                <FaXTwitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400 text-center md:text-left">
              © 2024 Love Water. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy-policy" className="text-gray-400 hover:text-cyan-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms-of-service" className="text-gray-400 hover:text-cyan-400 transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}