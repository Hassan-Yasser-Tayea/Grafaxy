// src/pages/ServicesPage.jsx
import React from 'react';
import { FaPaintBrush, FaBullhorn, FaPalette, FaPenNib, FaImages, FaFileSignature } from 'react-icons/fa';
import Footer from '../components/Footer/Footer';
const services = [
  {
    title: 'تصميم لوجو احترافي',
    description: 'نقوم بتصميم شعارات احترافية تمثل علامتك التجارية.',
    icon: <FaPenNib className="text-yellow-500 text-3xl" />,
  },
  {
    title: 'الهوية البصرية الكاملة',
    description: 'بناء هوية متكاملة تشمل الألوان، الخطوط، والدليل البصري.',
    icon: <FaPalette className="text-purple-500 text-3xl" />,
  },
  {
    title: 'تصميمات سوشيال ميديا',
    description: 'تصاميم جذابة واحترافية لحسابات التواصل الاجتماعي.',
    icon: <FaBullhorn className="text-blue-500 text-3xl" />,
  },
  {
    title: 'خدمات تصميم أخرى',
    description: 'نوفر تصاميم كروت شخصية، بوسترات، بانرات والمزيد.',
    icon: <FaPaintBrush className="text-pink-500 text-3xl" />,
  },
  {
    title: 'معالجة وتعديل الصور',
    description: 'نقوم بتحسين جودة الصور، إزالة الخلفيات، وتعديلات فوتوشوب احترافية.',
    icon: <FaImages className="text-indigo-500 text-3xl" />,
  },
  {
    title: 'تصميم نماذج قابلة للطباعة',
    description: 'إنشاء تصاميم مثل فواتير، شهادات، قوائم أسعار، وبطاقات دعوة.',
    icon: <FaFileSignature className="text-teal-500 text-3xl" />,
  },
];

const ServicesPage = () => {
  return (
    <div className="bg-black min-h-screen py-12 px-4 sm:px-8 lg:px-16 text-right mt-10">
      <h1 className="text-4xl font-bold text-center text-white  mb-6">خدماتنا</h1>
      <p className="text-center text-white font-bold max-w-2xl mx-auto mb-12">
        نقدم خدمات تصميم احترافية تساعدك على بناء علامة تجارية قوية وملفتة.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-[#ffc107] rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300 text-right"
          >
            <div className="mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold text-white font-bold mb-2">{service.title}</h3>
            <p className="text-white font-bold">{service.description}</p>
          </div>
        ))}
      </div>
      <Footer/>
    </div>
  );
};

export default ServicesPage;
