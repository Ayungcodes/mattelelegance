"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag, Star } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Nora Set - Blazer & Trousers",
    price: "₦30,000",
    image: "/images/product-1.jpeg",
    category: "Ready-to-Wear",
  },
  {
    id: 2,
    name: "Ashoke Skirt",
    price: "₦40,000",
    image: "/images/product-2.jpeg",
    category: "Signature Collection",
  },
  {
    id: 3,
    name: "Wura Dress",
    price: "₦35,000",
    image: "/images/product-3.jpeg",
    category: "Luxury Essentials",
  },
  {
    id: 4,
    name: "Clara Dress",
    price: "₦50,000",
    image: "/images/product-4.jpeg",
    category: "Limited Edition",
  },
];

const FeaturedProducts = () => {
  return (
    <section className="bg-white py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-gold-600 font-medium tracking-[0.3em] uppercase text-sm mb-4 block"
            >
              The Collection
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-serif text-black leading-tight">
              Featured Masterpieces
            </h2>
          </div>
          <button className="text-black border-b-2 border-gold-500 pb-1 font-semibold hover:text-yellow-600 duration-300 transition-colors cursor-pointer">
            View All Products
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-6">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white text-black px-6 py-3 flex items-center gap-2 font-medium shadow-xl cursor-pointer hover:bg-gold-500 hover:text-yellow-700 transition-colors"
                  >
                    <ShoppingBag size={18} />
                    Add to Cart
                  </motion.button>
                </div>
              </div>

              {/* Product Info */}
              <div className="text-center">
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-2">
                  {product.category}
                </p>
                <h3 className="text-lg font-medium text-black mb-1 group-hover:text-gold-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-gold-600 font-semibold">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;