import React from 'react';

const PricingHero = () => {
  return (
    <section className="bg-gradient relative px-5 pt-12 pb-[450px] text-center md:px-28">
      <img
        alt=""
        src="/images/pricing-hero.svg"
        srcSet="/images/pricing-hero.svg 1x, /images/pricing-hero.svg 2x"
        width="100"
        height="100"
        decoding="async"
        className="absolute left-0 w-full"
        loading="lazy"
        style={{ color: 'transparent' }}
      />

      <h1 className="section-title">
        يمكنك الاشتراك في أي باقة لمدة شهر و إلغاء الاشتراك في أي وقت،
        والدفع يتم عن طريق سترايب بشكل آمن وسلس
        (أبل باي - جوجل باي - كروت بنكية)
      </h1>

      <h3 className="py-5 text-xl font-bold text-soft-100 md:text-2xl">
        كل الباقات تشمل التالي:
      </h3>

      <ul className="mx-auto w-2/3 list-inside list-disc font-medium text-soft-100 md:text-2xl text-right">
        <li>مصمم ومدير مشاريع مخصص لك.</li>
        <li>لوحة تحكم الخاصة بك لإدارة طلبات التصميم.</li>
        <li>التواصل المباشر مع المصمم.</li>
        <li>تسليم الطلبات خلال مدى أقصاه 48 ساعة (ما عدا باقة ماكس تُسلم في نفس اليوم).</li>
        <li>تنزيل كل الملفات الأصلية لكل تصميم.</li>
        <li>مكتبة صور مجانية.</li>
      </ul>
    </section>
  );
};

export default PricingHero;
