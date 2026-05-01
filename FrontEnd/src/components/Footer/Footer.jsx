import React from 'react';

const Footer = () => {
  return (
    <div className="dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 pb-20 pt-5 bg-[#020000] text-white">
          <div className="py-8 px-4">
            <a href="/" className="text-[#ffc107] font-semibold tracking-widest text-2xl uppercase sm:text-3xl">
             Grafixy
            </a>
            <p className="text-[#ffffff] font-bold dark:text-white/70 lg:pr-24 pt-3">
              منصة تصميمات احترافية تقدم لك كل الأدوات التي تحتاجها لتصميم مشاريعك بسهولة وباشتراك شهري مرن.
            </p>
            <p className="mt-4 text-sm text-[#ffffff] font-bold dark:text-gray-400">
              اشترك الآن وتمتع بوصول غير محدود لجميع القوالب والأدوات.
            </p>
          </div>

          <div className="col-span-2 grid grid-cols-2 sm:grid-cols-3 md:pl-10">
            <div className="py-8 px-4">
              <h1 className="text-xl text-white font-bold sm:text-left mb-3">روابط مهمة</h1>
              <ul className="space-y-3">
                <li>
                  <a href="/" className="text-[#ffffff] font-bold dark:text-gray-400 hover:dark:text-white hover:text-[#ffc107] duration-300">
                    الرئيسية
                  </a>
                </li>
                <li>
                  <a href="/pricing" className="text-[#ffffff] font-bold dark:text-gray-400 hover:dark:text-white hover:text-[#ffc107] duration-300">
                    الاشتراكات
                  </a>
                </li>
                <li>
                  <a href="/features" className="text-[#ffffff] font-bold dark:text-gray-400 hover:dark:text-white hover:text-[#ffc107]duration-300">
                    المميزات
                  </a>
                </li>
                <li>
                  <a href="/contact" className="text-white font-bold dark:text-gray-400 hover:dark:text-white hover:text-[#ffc107] duration-300">
                    تواصل معنا
                  </a>
                </li>
              </ul>
            </div>

            <div className="py-8 px-4">
              <h1 className="text-xl text-white font-bold sm:text-left mb-3">روابط سريعة</h1>
              <ul className="space-y-3">
                <li>
                  <a href="/tutorials" className="text-[#ffffff] font-bold dark:text-gray-400 hover:dark:text-white hover:text-[#ffc107] duration-300">
                    الدروس
                  </a>
                </li>
                <li>
                  <a href="/faq" className="text-[#ffffff] font-bold dark:text-gray-400 hover:dark:text-white hover:text-[#ffc107] duration-300">
                    الأسئلة الشائعة
                  </a>
                </li>
                <li>
                  <a href="/blog" className="text-[#ffffff] font-bold dark:text-gray-400 hover:dark:text-white hover:text-[#ffc107] duration-300">
                    المدونة
                  </a>
                </li>
                <li>
                  <a href="/terms" className="text-[#ffffff] font-bold dark:text-gray-400 hover:dark:text-white hover:text-[#ffc107] duration-300">
                    الشروط والسياسات
                  </a>
                </li>
              </ul>
            </div>

            <div className="py-8 px-4 col-span-2 sm:col-auto">
              <h1 className="text-xl text-white font-bold sm:text-left mb-3">تواصل معنا</h1>
              <div>
                <div className="flex items-center gap-3 text-white font-bold">
                  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path d="M224 512c35.3 0 64-28.7 64-64v-32H160v32c0 35.3 28.7 64 64 64zM96 224v160h256V224H96zm48 64c0 17.7-14.3 32-32 32s-32-14.3-32-32 14.3-32 32-32 32 14.3 32 32zM224 160c-35.3 0-64 28.7-64 64v32h128v-32c0-35.3-28.7-64-64-64zM416 224v160H320V224h96zm-32 80a24 24 0 1 1-48 0 24 24 0 0 1 48 0z"></path>
                  </svg>
                  <p>القاهرة، مصر</p>
                </div>

                <div className="text-white font-white flex items-center gap-3 mt-6">
                  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 320 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path d="M272 0H48C21.5 0 0 21.5 0 48v416c0 26.5 21.5 48 48 48h224c26.5 0 48-21.5 48-48V48c0-26.5-21.5-48-48-48zM160 480c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm112-108c0 6.6-5.4 12-12 12H60c-6.6 0-12-5.4-12-12V60c0-6.6 5.4-12 12-12h200c6.6 0 12 5.4 12 12v312z"></path>
                  </svg>
                  <p>+20 123 456 789</p>
                </div>

                <div className="flex items-center gap-3 mt-6">
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" className="text-3xl text-white hover:text-[#ffc107] duration-300" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 11.7-29.5 9-99.5 9-132.1s2.7 102.7-9 132.1z"></path>
                    </svg>
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-white text-3xl hover:text-[#ffc107] duration-200" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z"></path>
                    </svg>
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" className="text-white text-3xl hover:text-[#ffc107] duration-200" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"></path>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="text-center pb-8text-[#ffffff] text-white font-bold dark:text-white/70">
          جميع الحقوق محفوظة © 2025  Grafixy
        </p>
      </div>
    </div>
  );
};

export default Footer;
