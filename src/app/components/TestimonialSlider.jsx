"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  { name: "Adesua T.", role: "Wedding Guest", text: "The detail on the Agbada is insane. I felt like royalty." },
  { name: "Chioma R.", role: "Boutique Owner", text: "Best wholesale partnership I’ve had in Lagos. Quality is 10/10." },
  { name: "Sarah J.", role: "Stylist", text: "Mattelegance is the only brand that gets the Afrocentric-modern mix right." },
  { name: "Fatima B.", role: "Entrepreneur", text: "I’ve styled over 5 pieces from them, and the compliments never stop." },
  { name: "Olamide W.", role: "Fashion Blogger", text: "Luxury that actually feels like luxury. The fabric weight is perfect." },
  { name: "Zainab A.", role: "Retail Customer", text: "Fast shipping to London and the fit was exactly as described!" },
  { name: "Nneka E.", role: "Creative Director", text: "Sophistication meets heritage. My go-to for red carpet events." },
  { name: "Blessing U.", role: "Repeat Client", text: "Successfully styled my whole bridal train. Truly legendary service." },
  { name: "Amara K.", role: "Influencer", text: "The gold embroidery doesn't fade. It’s pure craftsmanship." },
  { name: "Yejide S.", role: "Corporate Exec", text: "Perfect for the office and the after-party. Highly recommend." },
];

const TestimonialCard = ({ item }) => (
  <div className="w-[350px] shrink-0 p-8 mx-4 bg-zinc-900 border border-white/5 rounded-2xl flex flex-col justify-between hover:border-gold-600/50 transition-colors duration-500">
    <div>
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={14} className="fill-gold-500 text-gold-500" />
        ))}
      </div>
      <p className="text-gray-300 italic leading-relaxed">{item.text}</p>
    </div>
    <div className="mt-8 pt-6 border-t border-white/5">
      <p className="text-white font-semibold">{item.name}</p>
      <p className="text-gold-500 text-xs uppercase tracking-widest">{item.role}</p>
    </div>
  </div>
);

const TestimonialSlider = () => {
  return (
    <section className="bg-[#0B0B0B] py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <h2 className="text-gold-500 font-medium tracking-[.4em] uppercase text-sm mb-4">
          The Mattelegance Experience
        </h2>
        <h3 className="text-4xl md:text-5xl font-serif text-white">
          Voices of the <span className="italic">Styled</span>
        </h3>
      </div>

      {/* The Infinite Marquee */}
      <div className="flex relative">
        {/* Row 1: Moving Left */}
        <motion.div 
          animate={{ x: [0, -1950] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex"
        >
          {[...testimonials, ...testimonials].map((item, index) => (
            <TestimonialCard key={index} item={item} />
          ))}
        </motion.div>
        
        {/* Gradient Blurs to hide edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0B0B0B] to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0B0B0B] to-transparent z-10" />
      </div>

      {/* Row 2: Moving Right (Optional for extra "Fullness") */}
      <div className="flex mt-8 relative">
        <motion.div 
          animate={{ x: [-1950, 0] }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="flex"
        >
          {[...testimonials, ...testimonials].map((item, index) => (
            <TestimonialCard key={index} item={item} />
          ))}
        </motion.div>
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0B0B0B] to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0B0B0B] to-transparent z-10" />
      </div>
    </section>
  );
};

export default TestimonialSlider;