"use client";

import Image from "next/image";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white border-t border-white/5">
      {/* 1. Final Call to Action Section */}
      <div className="bg-gold-600 px-6 py-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-serif text-black font-bold mb-2">
              Ready to redefine your elegance?
            </h2>
            <p className="text-black/80 font-medium">
              Join 1M+ women styled by Mattelegance globally.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-black text-white px-10 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-zinc-900 transition-colors shadow-2xl"
          >
            Start Shopping <ArrowRight size={20} />
          </motion.button>
        </div>
      </div>

      {/* 2. Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand & Mission */}
          <div className="space-y-6">
            <h3 className="text-2xl font-serif font-bold tracking-tighter">
              MATTELEGANCE
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Elevating the modern woman through luxury Afrocentric designs.
              Bridging the gap between heritage and contemporary sophistication.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:scale-110 transition-transform">
                <Image
                  src="/images/instagram.png"
                  alt="Instagram"
                  width={20}
                  height={20}
                />
              </a>

              <a href="#" className="hover:scale-110 transition-transform">
                <Image
                  src="/images/tik-tok.png"
                  alt="TikTok"
                  width={20}
                  height={20}
                />
              </a>

              <a href="#" className="hover:scale-110 transition-transform">
                <Image
                  src="/images/facebook.png"
                  alt="Facebook"
                  width={20}
                  height={20}
                />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold-500 uppercase tracking-widest text-xs font-bold mb-6">
              Collections
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  New Arrivals
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Ready-to-Wear
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Signature Agbada
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Wholesale Portal
                </a>
              </li>
            </ul>
          </div>

          {/* Support & Policy */}
          <div>
            <h4 className="text-gold-500 uppercase tracking-widest text-xs font-bold mb-6">
              Customer Care
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Return Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Size Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-gold-500 uppercase tracking-widest text-xs font-bold mb-6">
              Visit Our Atelier
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gold-500 shrink-0" />
                <span>
                  11 Casamance Street, Wuse, <br />
                  Abuja, Nigeria
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gold-500 shrink-0" />
                <span>+234 806 311 7555</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-gold-500 shrink-0" />
                <span>info@mattelelegance.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 3. Bottom Bar */}
        <div className="border-t border-white/5 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 uppercase tracking-widest">
          <p>© {currentYear} Mattelegance. All rights reserved.</p>
          <p>Designed with ❤️ by Gaius Emmanuel</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
