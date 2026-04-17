"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Scissors, Globe, CheckCircle2 } from "lucide-react";
import image from "../../../public/images/product-5.jpeg"

const stats = [
  { 
    icon: <Award className="text-gold-500" size={28} />, 
    label: "1M+ Women Styled", 
    desc: "A global community of elegance and cultural pride." 
  },
  { 
    icon: <Globe className="text-gold-500" size={28} />, 
    label: "Wholesale & Retail", 
    desc: "Premium quality accessible for individuals and boutiques." 
  },
];

const AboutTrust = () => {
  return (
    <section className="bg-black text-white py-24 px-6 lg:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative group"
          >
            {/* Decorative Gold Frame */}
            <div className="absolute -inset-4 border border-gold-600/30 translate-x-8 translate-y-8 hidden md:block" />
            
            <div className="relative aspect-square overflow-hidden bg-zinc-900">
              <Image 
                src={image} // Use a high-end detail shot here
                alt="Afrocentric Design Craftsmanship"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            
            {/* Floating Trust Badge */}
            <div className="absolute -bottom-6 -right-6 bg-gold-600 text-black p-8 hidden md:block shadow-2xl">
              <p className="text-3xl font-bold leading-none">100%</p>
              <p className="text-xs uppercase tracking-tighter font-semibold">Authentic Craft</p>
            </div>
          </motion.div>

          {/* Right: Text Side */}
          <div className="space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <span className="text-gold-500 font-medium tracking-[.4em] uppercase text-sm mb-4 block">
                Our Heritage
              </span>
              <h2 className="text-4xl md:text-6xl font-serif leading-tight mb-6">
                Where Tradition Meets <span className="italic text-gold-400">Luxury</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
                {`At Mattelegance, we don't just make clothes; we curate identities. 
                Our mission is to elevate your style with luxury Afrocentric designs 
                that bridge the gap between ancient heritage and modern sophistication.`}
              </p>
            </motion.div>

            {/* Trust Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
              {stats.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="flex flex-col gap-4 p-6 border border-white/10 bg-zinc-900/50 backdrop-blur-sm"
                >
                  {item.icon}
                  <div>
                    <h4 className="text-lg font-semibold text-white">{item.label}</h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Fashion Tips/Social Proof Callout */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="flex items-center gap-4 p-4 bg-gold-600/10 border-l-4 border-gold-600"
            >
              <Scissors className="text-gold-500 shrink-0" size={20} />
              <p className="text-sm italic text-gray-300">
                Join our community for exclusive fashion tips and styling guides 
                curated by our lead designers.
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutTrust;