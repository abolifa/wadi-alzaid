"use client";

import { motion } from "framer-motion";
import { Leaf, Wheat } from "lucide-react";

const AboutWadiAlZaid = () => {
  return (
    <section
      id="about"
      className="relative w-full min-h-dvh py-24 md:py-32 bg-[#f8f8f8] overflow-hidden"
    >
      <motion.div
        className="absolute top-10 left-10 text-green-600 opacity-30"
        animate={{
          y: [0, 15, 0],
          rotate: [0, 10, 0],
          transition: {
            repeat: 0,
            ease: [0.42, 0, 0.58, 1],
          },
        }}
        viewport={{ once: true }}
      >
        <Leaf size={60} />
      </motion.div>

      <motion.div
        className="absolute bottom-20 left-1/2 text-yellow-500 opacity-30"
        animate={{ y: [0, 15, 0], rotate: [0, 10, 0] }}
        transition={{ repeat: 0 }}
        viewport={{ once: true }}
      >
        <Wheat size={70} />
      </motion.div>

      <motion.div
        className="absolute top-1/3 right-12 w-24 h-24 rounded-full bg-white shadow-xl opacity-50"
        animate={{ scale: [1, 1.1, 1], y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-snug">
            من نحن
          </h2>

          <p className="text-gray-700 text-lg leading-[1.9] mb-6 text-justify">
            شركة <span className="font-bold text-gray-900">وادي الزيد</span> هي
            شركة ليبية متخصصة في استيراد المواد الغذائية من أفضل المصادر
            العالمية. نركز على توفير منتجات عالية الجودة تلبي احتياجات السوق
            المحلي بمعايير موثوقة وسعر منافس، مع التزام كامل بتحقيق أعلى مستويات
            السلامة الغذائية.
          </p>

          <p className="text-gray-700 text-lg leading-[1.9] text-justify">
            منذ تأسيسنا، نعمل على بناء شراكات دائمة مع موردين موثوقين حول
            العالم، مع تطوير عمليات الاستيراد، وتعزيز سلسلة التوريد، وتقديم
            منتجات تصل للمستهلك بأفضل جودة وبأعلى درجات الأمان.
          </p>

          <motion.a
            href="#products"
            className="inline-block mt-8 px-10 py-4 rounded-full font-semibold bg-gray-900 text-white hover:bg-gray-800 transition-colors shadow-md"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            استعرض منتجاتنا
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="relative"
        >
          <img
            src="/meta/logo.png"
            alt="شركة وادي الزيد"
            className="object-cover w-full h-full"
          />
        </motion.div>
      </div>

      <motion.img
        src="/shapes/flower-one.png"
        alt="زخرفة"
        className="absolute bottom-0 w-40 h-auto z-200 left-0 pointer-events-none select-none"
        initial={{ opacity: 0, y: 40, scale: 0.9 }}
        whileInView={{
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 1.2, ease: [0.42, 0, 0.58, 1] },
        }}
        viewport={{ once: true }}
      />

      <motion.img
        src="/shapes/flower-two.png"
        alt="زخرفة"
        className="absolute top-5 hidden sm:block w-32 h-auto right-0 pointer-events-none select-none"
        initial={{ opacity: 0, y: -40, scale: 0.9 }}
        whileInView={{
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 1.2, delay: 0.3, ease: [0.42, 0, 0.58, 1] },
        }}
        viewport={{ once: true }}
      />
    </section>
  );
};

export default AboutWadiAlZaid;
