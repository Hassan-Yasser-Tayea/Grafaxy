import React from 'react';
import Footer from '../components/Footer/Footer';
const About = () => {
  return (
    <section className="bg-[#020000] px-6 py-16 md:px-20 text-white text-right">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-secondary-100 mb-4 md:text-4xl">
          مين إحنا في تصاميم؟
        </h2>
        <p className="text-lg text-secondary-200 mb-8 md:text-xl leading-relaxed">
           هي منصة بتقدملك كل خدمات التصميم اللي ممكن تتخيلها، من غير صداع ولا وجع دماغGrafixy 
          عندنا فريق محترف شغال على راحتك ونجاح شغلك. إحنا هنا علشان نخلي البراند بتاعك يلمع ويظهر بأحسن صورة قدام عملاءك.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-xl font-semibold text-secondary-100 mb-3">إحنا بنهتم بـ:</h3>
            <ul className="list-disc pr-5 text-secondary-200 space-y-2">
              <li>تصاميم احترافية تليق بشركتك أو مشروعك</li>
              <li>سرعة في التسليم من غير ما نقلل من الجودة</li>
              <li>سعر ثابت وواضح من غير أي مفاجآت</li>
              <li>دعم دايم ليك طول فترة اشتراكك</li>
            </ul>
          </div>

          <div className="rounded-lg overflow-hidden shadow-md">
            <img
              src="team_work.png"
              alt="Grafixy فريق "
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
      <Footer/>
    </section>
  );
};

export default About;
