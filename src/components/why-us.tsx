"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Globe2, Timer, BadgeCheck } from "lucide-react";

const features = [
  {
    icon: <ShieldCheck size={40} className="text-green-700" />,
    title: "جودة مضمونة",
    text: "نقدم منتجات مختارة بعناية وفق أعلى معايير الجودة العالمية لضمان ثقة المستهلك.",
  },
  {
    icon: <Globe2 size={40} className="text-yellow-600" />,
    title: "مصادر عالمية",
    text: "نتعامل مع أفضل الموردين حول العالم لضمان تنوع المنتجات وموثوقية التوريد.",
  },
  {
    icon: <Timer size={40} className="text-blue-700" />,
    title: "تسليم سريع ومنتظم",
    text: "نعتمد نظام توريد فعال يضمن وصول المنتجات في الوقت المحدد وبأفضل حالة.",
  },
  {
    icon: <BadgeCheck size={40} className="text-red-600" />,
    title: "أسعار تنافسية",
    text: "نوازن بين الجودة الممتازة والسعر المناسب لتقديم أفضل قيمة للمستهلك.",
  },
];

const WhyUs = () => {
  return (
    <section id="why-us" className="relative w-full py-24 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-6 md:px-10 text-center">
        <motion.h2
          className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          لماذا نحن؟
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-10">
          {features.map((f, i) => (
            <motion.div
              key={i}
              className="p-7 bg-gray-50 rounded-2xl shadow-md hover:shadow-lg transition-all"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              viewport={{ once: true }}
            >
              <div className="mb-4 flex justify-center">{f.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {f.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
