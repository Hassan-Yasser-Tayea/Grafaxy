import React from "react";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="flex flex-col-reverse items-center justify-center px-6 py-12 md:flex-row md:px-24 md:py-20 bg-[#020000] via-red-100 to-red-50"
    >
      {/* Text Content */}
      <div className="max-w-xl text-center md:text-left md:max-w-lg">
        <h1 className="mb-6 text-3xl font-extrabold leading-snug text-[#ffffff] md:text-5xl">
          اطلب كل ما تحتاجه من التصاميم الجرافيكس لنشاطك التجاري بشكل لا محدود وباشتراك شهري ثابت
        </h1>
        <p className="mb-8 text-lg leading-relaxed text-[#ffffff] md:text-xl">
          منصة تصاميم تساعد أصحاب المتاجر الالكترونية ومقدمي الخدمات والوكالات الإعلانية في الحصول على كل ما يحتاجونه من التصاميم الإبداعية لمشروعاتهم التجارية، بكلفة أقل، جودة أفضل، سرعة في التسليم، ونظام اشتراك شهري ثابت.
        </p>
      </div>

      {/* Image */}
      <div className="mb-10 w-full max-w-md md:mb-0 md:ml-12">
        <img
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80"
          alt="تصميم جرافيكي احترافي"
          className="w-full rounded-lg shadow-lg"
          loading="lazy"
        />
      </div>
    </section>
  );
};

export default HeroSection;
