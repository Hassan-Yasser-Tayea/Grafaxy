import React, { useState } from 'react';
import { FaWhatsapp, FaEnvelope, FaFacebookF, FaInstagram, FaPhoneAlt } from 'react-icons/fa';
import Footer from '../components/Footer/Footer';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Message Sent:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="bg-[#020000] text-white px-6 py-16 md:px-20 text-right">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-secondary-100 mb-6 md:text-4xl">
          ازاي تتواصل معانا؟
        </h2>
        <p className="text-secondary-200 text-lg mb-10">
          لو عندك أي استفسار أو محتاج تبدأ معانا، إحنا جاهزين نسمعك بأي طريقة تريحك.
        </p>

      <div className="flex flex-row items-center justify-end gap-4 pr-8">

          {/* عمود فاضي للنموذج مستقبلاً */}
          <div className="space-y-6 order-2 md:order-1" />

          {/* عمود وسائل التواصل */}
          <div className="space-y-6 order-1 md:order-2 text-right">
            <div className="flex flex-row-reverse items-center justify-end gap-4 pr-4">
              <FaPhoneAlt className="text-green-600 text-xl" />
              <span className="text-secondary-100 text-lg">0100 123 4567</span>
            </div>

            <div className="flex flex-row-reverse items-center justify-end gap-4 pr-4">
              <FaWhatsapp className="text-green-500 text-xl" />
              <a
                href="https://wa.me/201001234567"
                className="text-lg text-secondary-100 hover:underline"
                target="_blank" rel="noreferrer"
              >
                ابعتلنا على واتساب
              </a>
            </div>

            <div className="flex flex-row-reverse items-center justify-end gap-4 pr-4">
              <FaEnvelope className="text-red-500 text-xl" />
              <a
                href="mailto:contact@Grafixy.com"
                className="text-lg text-secondary-100 hover:underline"
              >
                contact@Grafixy.com
              </a>
            </div>

            <div className="flex flex-row-reverse items-center justify-end gap-4 pr-4">
              <FaFacebookF className="text-blue-600 text-xl" />
              <a
                href="https://facebook.com/Grafixy"
                className="text-lg text-secondary-100 hover:underline"
                target="_blank" rel="noreferrer"
              >
                تابعنا على فيسبوك
              </a>
            </div>

            <div className="flex flex-row-reverse items-center justify-end gap-4 pr-4">
              <FaInstagram className="text-pink-500 text-xl" />
              <a
                href="https://instagram.com/Grafixy"
                className="text-lg text-secondary-100 hover:underline"
                target="_blank" rel="noreferrer"
              >
                شوف شغلنا على إنستجرام
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </section>
  );
};

export default ContactPage;
