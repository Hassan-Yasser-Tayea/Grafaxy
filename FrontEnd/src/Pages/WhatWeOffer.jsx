import React from 'react';
import Footer from '../components/Footer/Footer';
import { NavLink } from 'react-router-dom';
const offers = [
  {
    icon: 'Unlimited.png',
    title: 'تصاميم مش بتخلص',
    description: 'اطلب عدد اللي انت عايزه من التصاميم كل شهر، مفيش أي حدود ولا قيود.',
  },
  {
    icon: 'fixe_price.avif',
    title: 'سعر ثابت كل شهر',
    description: 'هتدفع اشتراك شهري ثابت بيغطي كل شغلك، من غير أي مصاريف زيادة.',
  },
  {
    icon: 'fastdelivery.png',
    title: 'تسليم سريع جداً',
    description: 'هيوصلك التصميم في خلال 24 لـ 48 ساعة، بسرعة وجودة مفيش بعدها.',
  },
  {
    icon: 'customer-service-icon.svg',
    title: 'دعم فني ليك بس',
    description: 'معاك فريق محترف شغله إنه يساعدك ويشتغل معاك على كل تفصيلة.',
  },
];

const faqs = [
  {
    q: 'إزاي أبدأ الاشتراك؟',
    a: 'بكل بساطة، سجل حسابك واختر الباقة المناسبة ليك، وابدأ في إرسال الطلبات فورًا.',
  },
  {
    q: 'هل أقدر أطلب تعديل على التصميم؟',
    a: 'أكيد! تقدر تطلب عدد غير محدود من التعديلات لحد ما تكون راضي تمامًا.',
  },
  {
    q: 'هل في فترة تجربة مجانية؟',
    a: 'حاليًا مفيش، لكن تقدر تلغي الاشتراك في أي وقت من غير أي التزام.',
  },
];

const reasons = [
  'فريق تصميم محترف بخبرة سنين في مجالات مختلفة.',
  'مرونة كاملة في تعديل الطلبات لحد ما تكون راضي.',
  'خدمة عملاء سريعة ومتوفرة بشكل دائم.',
  'تصميمات بجودة عالية جاهزة للنشر فورًا.',
  'أسلوب شغل منظم وسهل في التواصل والمتابعة.',
];

const WhatWeOffer = () => {
  return (
    <section className="px-4 sm:px-6 lg:px-20 py-12 text-right pt-[80px] bg-[#020000]">
      <div className="container mx-auto">
        {/* العنوان الرئيسي */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 text-center md:text-right">
         ؟ Grafixy بنقدملك إيه في 
        </h2>
        <p className="text-white font-bold mb-10 max-w-3xl text-base sm:text-lg md:text-xl mx-auto md:mx-0 text-center md:text-right">
          في تصاميم، هتلاقي كل خدمات التصميم اللي محتاجها لشغلك، بجودة عالية وسعر يناسبك.
        </p>

        {/* العروض */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {offers.map((offer, index) => (
            <div
              key={index}
              className="rounded-xl bg-[#ffc107] font-bold p-6 shadow-sm hover:shadow-md text-white transition duration-200 text-center"
            >
              <img
                src={offer.icon}
                alt={offer.title}
                className="w-16 h-16 mb-4 mx-auto"
              />
              <h3 className="text-lg sm:text-xl font-semibold text-secondary-100 mb-2">
                {offer.title}
              </h3>
              <p className="text-secondary-200 text-sm leading-relaxed">{offer.description}</p>
            </div>
          ))}
        </div>

        {/* ليه تختار تصاميم */}
        <div className="my-20">
          <h3 className="text-xl sm:text-2xl font-bold text-white font-bold mb-6 text-center md:text-right">؟Grafixy ليه تختار</h3>
          <ul className="space-y-4 text-white font-bold text-sm sm:text-base list-disc pr-5">
            {reasons.map((reason, i) => (
              <li key={i}>{reason}</li>
            ))}
          </ul>
        </div>

        {/* الأسئلة الشائعة */}
        <div className="my-20">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 text-center md:text-right">أسئلة بنسمعها كتير</h3>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-[#ffc107] p-4 rounded shadow-sm">
                <h4 className="font-semibold font-bold text-white mb-2">{faq.q}</h4>
                <p className="text-white font-bold text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA دعوة للتسجيل */}
        <div className="text-center bg-[#ffc107] rounded-lg p-6 sm:p-10 mt-16 shadow-md">
          <h3 className="text-xl sm:text-2xl font-bold mb-4 text-white">
            جاهز تبدأ تجربتك الاحترافية مع التصميم؟
          </h3>
          <p className="text-white font-bold mb-4">سجل دلوقتي وابدأ تطلب تصميماتك على طول</p>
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
      <Footer />
    </section>
  );
};

export default WhatWeOffer;
