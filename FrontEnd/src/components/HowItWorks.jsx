import React from 'react';

const HowItWorks = () => {
  const steps = [
    {
      img: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=600&q=90',
      alt: 'رفع الطلب',
      text: 'ارفع طلبك عن طريق لوحة التحكم الخاصة بك داخل منصة تصاميم. يمكنك تحديد نوع التصميم، مقاساته وكل التفاصيل المتعلقة به ورفعها من داخل المنصة مباشرة.'
    },
    {
      img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=90',
      alt: 'بدء التنفيذ',
      text: 'سنختار المصمم المناسب لك لبدء العمل في طلبك، يتم تسليم طلبك خلال 24 إلى 48 ساعة كحد أقصى، ويمكنك طلب تعديلات بشكل لا محدود حتى تكون راضي 100%.'
    },
    {
      img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=90',
      alt: 'استلام التصميم',
      text: 'عندما تكون راضيًا عن التصميم، يمكنك تنزيله مباشرة من المنصة مع كل الملفات الأصلية.'
    }
  ];

  return (
    <section className="py-12 px-6 md:px-16 text-right bg-[#020000]">
      <h2 className="section-title mb-4 text-3xl font-extrabold text-[#ffc107] md:mb-8 md:text-4xl">
      ؟ Grafixy كيف تعمل منصة 
      </h2>
      <p className="mx-auto max-w-3xl mb-10 font-medium text-[#ffffff] md:text-xl leading-relaxed">
        لوحة تحكم سهلة وبسيطة لإدارة أعمال التصميم الخاصة بك والتواصل مع المصمم الخاص بك وطلب التعديلات وحتى إضافة أعضاء من فريقك.
      </p>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-20">
        {steps.map((step, index) => (
          <div
            key={index}
            className="min-h-[320px] rounded-xl bg-[#ffc107] p-8 shadow-lg transition-transform hover:scale-[1.03] duration-300"
          >
            <img
              src={step.img}
              alt={step.alt}
              width="100"
              height="100"
              className="mx-auto mb-6 md:w-28"
              loading="lazy"
            />
            <p className="text-secondary-200 text-lg leading-8 text-[#ffffff] font-bold">
              {step.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
