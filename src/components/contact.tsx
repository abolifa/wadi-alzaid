"use client";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setSent(false);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    formData.append("to", "info@wadialzaid.com.ly");

    try {
      const response = await fetch("https://relay.eratech.com.ly/send", {
        method: "POST",
        body: formData,
      });

      const text = await response.text();

      if (text.includes("OK")) {
        setSent(true);
        form.reset();
      } else {
        setError("⚠ حدث خطأ أثناء الإرسال");
      }
    } catch {
      setError("⚠ فشل الاتصال بالخادم");
    }

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="relative w-full py-28 bg-[#f7f7f7] text-gray-900 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(180,220,180,0.25),transparent_70%)]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[conic-gradient(from_90deg,rgba(255,240,200,0.4),transparent,rgba(200,255,200,0.3))] blur-[150px] opacity-80" />

      <div className="relative max-w-7xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-extrabold leading-relaxed text-gray-900">
            تواصل معنا
          </h2>
          <p className="text-gray-600 text-xl mt-6 max-w-2xl mx-auto leading-[1.9]">
            جاهزون للتوريد والتعاون، تواصل معنا للطلبات أو شراكات التوريد.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="bg-white rounded-3xl p-10 border border-gray-200 shadow-xl space-y-10"
          >
            <div className="flex gap-5 items-start">
              <Phone className="w-7 h-7 text-green-600 shrink-0" />
              <div>
                <h4 className="text-xl font-bold mb-2 text-gray-900">الهاتف</h4>
                <a
                  href="tel:+218912186060"
                  dir="ltr"
                  className="text-gray-700 hover:text-green-700 transition underline"
                >
                  +218 91 218 6060
                </a>
              </div>
            </div>

            <div className="flex gap-5 items-start">
              <Mail className="w-7 h-7 text-green-600 shrink-0" />
              <div>
                <h4 className="text-xl font-bold mb-2 text-gray-900">
                  البريد الإلكتروني
                </h4>
                <a
                  href="mailto:info@wadialzaid.com.ly"
                  className="text-gray-700 hover:text-green-700 transition underline"
                >
                  info@wadialzaid.com.ly
                </a>
              </div>
            </div>

            <div className="flex gap-5 items-start">
              <MapPin className="w-7 h-7 text-green-600 shrink-0" />
              <div>
                <h4 className="text-xl font-bold mb-2 text-gray-900">
                  العنوان
                </h4>
                <p className="text-gray-700">كرزاز - مصراتة | ليبيا</p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden h-[300px] border border-gray-200 shadow-md">
              <iframe
                src="https://maps.google.com/maps?q=32.34065861238693,15.094341084654713&z=15&output=embed"
                className="w-full h-full"
                loading="lazy"
              ></iframe>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="bg-white rounded-3xl p-10 border border-gray-200 shadow-xl flex flex-col gap-6"
          >
            <input
              name="name"
              placeholder="الاسم بالكامل"
              required
              className="p-4 rounded-xl bg-gray-100 text-gray-900 border border-gray-300 focus:ring-2 focus:ring-green-400 outline-none"
            />

            <input
              name="email"
              type="email"
              placeholder="البريد الإلكتروني"
              required
              className="p-4 rounded-xl bg-gray-100 text-gray-900 border border-gray-300 focus:ring-2 focus:ring-green-400 outline-none"
            />

            <input
              name="phone"
              placeholder="رقم الهاتف"
              className="p-4 rounded-xl bg-gray-100 text-gray-900 border border-gray-300 focus:ring-2 focus:ring-green-400 outline-none"
            />

            <input
              name="subject"
              placeholder="الموضوع"
              className="p-4 rounded-xl bg-gray-100 text-gray-900 border border-gray-300 focus:ring-2 focus:ring-green-400 outline-none"
            />

            <textarea
              name="message"
              rows={6}
              placeholder="اكتب رسالتك..."
              required
              className="p-4 rounded-xl bg-gray-100 text-gray-900 border border-gray-300 focus:ring-2 focus:ring-green-400 outline-none"
            />

            {sent && (
              <p className="text-green-600 text-sm text-center">
                ✓ تم إرسال الرسالة بنجاح
              </p>
            )}
            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="py-4 rounded-xl bg-green-600 hover:bg-green-700 transition text-white font-bold text-lg disabled:opacity-50"
            >
              {loading ? "جارٍ الإرسال..." : "إرسال الرسالة"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
