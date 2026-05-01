import React from "react";

const PricingCard = () => {
  return (
    <div
      id="pricing-card"
      className="relative z-10 px-5 pb-16 md:px-40 md:pb-0"
    >
      <div className="-mt-[410px] grid grid-cols-1 gap-10 md:grid-cols-3">
        {/* Max Monthly */}
        <div className="relative z-10 flex flex-col justify-between rounded-3xl border border-gray-300 bg-white px-6 pt-6 shadow-sm hover:shadow-lg transition-shadow duration-300">
          <div>
            <div className="relative z-10 rounded-3xl border border-gray-300 bg-gray-100 py-6 px-14 text-center">
              <h3 className="text-2xl font-semibold">ماكس الشهريه</h3>
              <h2 className="py-5 text-6xl font-extrabold">$649</h2>
              <span className="text-2xl font-medium text-gray-700">جهزلي الاحترافية</span>
            </div>
            <div className="pt-6">
              <p className="pb-6 text-lg font-medium leading-7 text-gray-600">
                للشركات الكبيرة او المؤسسات الحكومية و الوكالات الاعلانية التي تحتاج الى خدمة عملاء مستمرة و عدد لا متناهي من التصاميم و بشكل يومي
              </p>
              <h4 className="pb-4 text-center font-bold text-gray-800">
                كل شي في باقة بلس بالاضافة الى:
              </h4>
              <div className="grid grid-cols-1 gap-4 text-center text-gray-600">
                {[
                  "تصميم الهويات البصرية و الشعارات",
                  "العمل على تصميمين في نفس الوقت",
                  "تسليم التصاميم في نفس اليوم",
                  "دعم خاص و سريع",
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-center items-center gap-3">
                    <img
                      alt="check icon"
                      src="/icons/check.svg"
                      width={20}
                      height={20}
                      className="h-5 w-5"
                      loading="lazy"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <button className="mt-14 mb-12 mx-auto w-2/3 rounded-md border border-gray-300 bg-gray-100 px-8 py-4 font-bold text-primary transition duration-200 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
            إبدأ
          </button>
        </div>

        {/* Pro Monthly */}
        <div className="relative z-20 flex flex-col justify-between rounded-3xl border border-gray-300 bg-white px-6 pt-6 shadow-xl md:order-none hover:shadow-2xl transition-shadow duration-300">
          <div className="absolute top-0 left-0 h-[135px] w-full rounded-t-2xl bg-gradient-to-r from-purple-600 to-purple-800"></div>
          <div className="relative z-10">
            <div className="rounded-3xl border border-gray-300 bg-gray-100 py-6 px-14 text-center">
              <h3 className="text-2xl font-semibold text-gray-800">برو الشهريه</h3>
              <h2 className="py-5 text-6xl font-extrabold">$449</h2>
              <span className="text-2xl font-medium text-gray-700">جهزلي المتقدمة</span>
            </div>
            <div className="pt-6">
              <p className="pb-6 text-lg font-medium leading-7 text-gray-600">
                للشركات المتوسطة و المتاجر الالكترونية و المشاريع التي تحتاج الى عدة انواع مختلفة من التصاميم
              </p>
              <h4 className="pb-4 text-center font-bold text-gray-800">
                كل شي في الباقة الاساسية بالاضافة الى
              </h4>
              <div className="grid grid-cols-1 gap-4 text-center text-gray-600">
                {[
                  "تصميم و تعديل المواقع و صفحات الهبوط (سلة - زد - قنوات -ووردبرس و غيرها)",
                  "طلب تصميمات لعدة شركات / علامات تجارية",
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-center items-center gap-3">
                    <img
                      alt="check icon"
                      src="/icons/check.svg"
                      width={20}
                      height={20}
                      className="h-5 w-5"
                      loading="lazy"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <button className="mt-14 mb-12 mx-auto w-2/3 rounded-md bg-gradient-to-r from-purple-700 to-purple-900 px-8 py-4 font-bold text-white transition duration-200 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-600">
            إبدأ
          </button>
        </div>

        {/* Basic Monthly */}
        <div className="relative z-10 flex flex-col justify-between rounded-3xl border border-gray-300 bg-white px-6 pt-6 shadow-sm hover:shadow-lg transition-shadow duration-300">
          <div>
            <div className="relative z-10 rounded-3xl border border-gray-300 bg-gray-100 py-6 px-14 text-center">
              <h3 className="text-2xl font-semibold">بيسك الشهريه</h3>
              <h2 className="py-5 text-6xl font-extrabold">$249</h2>
              <span className="text-2xl font-medium text-gray-700">جهزلي الأساسية</span>
            </div>
            <div className="pt-6">
              <p className="pb-6 text-lg font-medium leading-7 text-gray-600">
                مناسبة للمشاريع الناشئة وأصحاب المتاجر الالكترونية و الخدمات مثل العيادات و مراكز التجميل و تشمل التالي:
              </p>
              <div className="grid grid-cols-1 gap-4 text-center text-gray-600">
                {[
                  "عدد لا محدود* من من طلبات التصميم الجرافيكس",
                  "عدد لا محدود من التعديلات و التغييرات",
                  "طلب تصميمات لشركة / علامة تجارية واحدة.",
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-center items-center gap-3">
                    <img
                      alt="check icon"
                      src="/icons/check.svg"
                      width={20}
                      height={20}
                      className="h-5 w-5"
                      loading="lazy"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <button className="mt-14 mb-12 mx-auto w-2/3 rounded-md border border-gray-300 bg-gray-100 px-8 py-4 font-bold text-primary transition duration-200 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
            إبدأ
          </button>
        </div>
      </div>

      <p className="hidden py-12 px-40 text-center text-2xl text-gray-400 md:block">
        *المصمم يعمل دائما على طلب او تعديل واحد في كل مرة حتى ينتهي منه و بعدها يبدا في العمل على الطلب الثاني مباشرة و في نفس اليوم
      </p>
    </div>
  );
};

export default PricingCard;
