import React from 'react';
import { NavLink } from 'react-router-dom';

const Banner2 = () => {
  return (
    <div className="min-h-[550px] flex justify-center items-center py-12 bg-[#020000]">
      <div className="container mx-auto px-4 sm:px-6">
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center rounded-3xl shadow-lg p-6 md:p-10"
          style={{ backgroundColor: '#ffc107' }}
        >
          {/* القسم الأول */}
          <div className="text-white space-y-3 text-center md:text-right" data-aos="slide-right">
            <p className="text-xs sm:text-sm tracking-widest uppercase opacity-80">
              اشتراك شهري
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold leading-tight uppercase">
              منصة تصاميم فوتوشوب
            </h1>
            <p className="text-xs sm:text-sm opacity-90">
              خدلك تصميم جديد كل شهر
            </p>
          </div>

          {/* القسم الأوسط: صورة */}
          <div data-aos="zoom-in" className="flex justify-center items-center h-56 sm:h-64 md:h-72">
           
          </div>

          {/* القسم الثالث */}
          <div className="text-white text-center md:text-left space-y-4" data-aos="zoom-out">
            <p className="text-lg sm:text-xl font-bold uppercase tracking-wide">
              مميزات الاشتراك
            </p>
            <ul className="list-disc list-inside text-xs sm:text-sm leading-6 opacity-90 text-right md:text-left">
              <li>تصاميم احترافية ومتنوعة</li>
              <li>تحديثات جديدة كل شهر</li>
              <li>دعم فني على طول</li>
              <li>تحميل من غير حدود</li>
            </ul>
            <div data-aos="fade-up" data-aos-offset="0" className="mt-4">
             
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
    </div>
  );
};

export default Banner2;
