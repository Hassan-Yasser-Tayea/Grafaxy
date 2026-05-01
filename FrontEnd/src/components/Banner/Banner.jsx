import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { NavLink } from 'react-router-dom';
const Banner = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="w-full bg-[#ffc107] text-white py-10 px-4 rounded-3xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* الجزء الأول: النص */}
        <div className="w-full md:w-1/3 text-center md:text-right space-y-3" data-aos="slide-right">
          <p className="text-xs sm:text-sm font-medium">
            منصتك لتصاميم احترافية جاهزة
          </p>
          <h1 className="text-2xl sm:text-3xl lg:text-5xl font-bold leading-snug uppercase">
            تصميمك الجاي
            <br />
            هيكون علينا!
          </h1>
          <p className="text-xs sm:text-sm" data-aos="fade-up">
            اشترك الآن وخد تصميمات جاهزة خلال 24 ساعة
          </p>
        </div>

        {/* الجزء الثاني: صورة أو لوجو */}
        <div className="w-full md:w-1/3 flex justify-center items-center" data-aos="zoom-in">
          {/* استبدل الصورة دي بصورتك */}
        </div>

        {/* الجزء الثالث: CTA */}
        <div className="w-full md:w-1/3 text-center md:text-left space-y-3" data-aos="zoom-out">
          <p className="text-lg sm:text-xl font-bold">
            اشتراك شهري. تصاميم غير محدودة.
          </p>
          <p className="text-xl sm:text-2xl font-bold" data-aos="fade-up">
            صمملك في وقتك!
          </p>
          <p className="text-xs sm:text-sm leading-relaxed" data-aos="fade-up">
            وفّر وقتك ومجهودك مع مصممين محترفين جاهزين يقدملك كل اللي محتاجه لتسويقك، سوشيال ميديا، أو أي شغل!
          </p>
          <div data-aos="fade-up" data-aos-offset="0">
            <button
                  className="bg-white py-2 px-5 sm:px-6 rounded-full text-sm sm:text-base font-semibold shadow-md hover:shadow-lg transition duration-300"
                  style={{ color: '#ffc107' }}
                >
                   <NavLink to="/pricing">
                  اشترك دلوقتي
                  </NavLink>
                </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
