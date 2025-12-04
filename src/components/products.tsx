"use client";

import { motion } from "framer-motion";

const products = [
  {
    name: "زيوت غذائية",
    image: "/products/oil.png",
  },
  {
    name: "معكرونة",
    image: "/products/pasta.png",
  },
  {
    name: "طحين ودقيق",
    image: "/products/flour.png",
  },
  {
    name: "أرز بأنواعه",
    image: "/products/rice-bag.png",
  },
  {
    name: "منتجات معلبة",
    image: "/products/canned.png",
  },
  {
    name: "سكر",
    image: "/products/sugar.png",
  },
];

const ProductsSection = () => {
  return (
    <section
      id="products"
      className="relative w-full py-24 md:py-32 bg-[#fdfdfd]"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 text-center">
        <motion.h2
          className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          منتجاتنا
        </motion.h2>

        <motion.p
          className="text-gray-700 text-lg max-w-2xl mx-auto leading-relaxed mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          تشكيلة واسعة من المنتجات الغذائية المختارة بعناية لتلبية احتياجات
          السوق الليبي بمعايير عالمية وجودة عالية.
        </motion.p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
          {products.map((product, i) => (
            <motion.div
              key={i}
              className="rounded-2xl overflow-hidden bg-white shadow-lg"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="h-64 w-full overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-gray-900">
                  {product.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
