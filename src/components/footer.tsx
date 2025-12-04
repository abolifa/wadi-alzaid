"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative w-full bg-gray-900 text-white pt-16 pb-8 overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.15 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
        className="absolute inset-0 bg-linear-to-tr from-green-700/40 to-yellow-500/40 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-3 gap-12 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img
            src="/meta/logo.png"
            alt="وادي الزيد"
            className="w-40 h-auto mb-5"
          />

          <p className="text-gray-300 leading-relaxed text-lg">
            شركة وادي الزيد لاستيراد المواد الغذائية. جودة، ثقة، وشراكات عالمية.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-lg"
        >
          <h3 className="text-xl font-bold mb-4">روابط سريعة</h3>

          <ul className="space-y-3 text-gray-300">
            <li>
              <a href="#hero" className="hover:text-white transition">
                الرئيسية
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-white transition">
                من نحن
              </a>
            </li>
            <li>
              <a href="#products" className="hover:text-white transition">
                منتجاتنا
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-white transition">
                تواصل معنا
              </a>
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-lg"
        >
          <h3 className="text-xl font-bold mb-4">تواصل معنا</h3>

          <div className="space-y-4 text-gray-300">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5" />
              <span>كرزاز - مصراتة | ليبيا</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5" />
              <a
                href="tel:+218912186060"
                dir="ltr"
                className="hover:text-white transition"
              >
                +218 91 218 6060
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5" />
              <a
                href="mailto:info@wadialzaid.com.ly"
                className="hover:text-white transition"
              >
                info@wadialzaid.com.ly
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="relative text-center text-gray-400 text-sm mt-12">
        © {new Date().getFullYear()} وادي الزيد. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
