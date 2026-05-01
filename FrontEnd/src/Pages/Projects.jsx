import React, { useState } from 'react';
import Footer from '../components/Footer/Footer';

const projects = [
  // ✅ تأكد إن IDs فريدة ومفيش عناصر مكررة
  {
    id: 1,
    title: 'تصميم شعار لمتجر إلكتروني',
    image: 'https://nafezly-production.fra1.cdn.digitaloceanspaces.com/uploads/portfolios/12337_60745c65e1a34-1618238565.jpg',
    description: 'شعار مميز تم تصميمه لمتجر يبيع منتجات رقمية.',
  }
  ,
  {
    id: 2,
    title: 'تصميم واجهات سوشيال ميديا احترافية',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_BD8ET_AmqO9eUvLKEy7pLiL40gMkA0L6rw&s',
    description: 'إنشاء قوالب جذابة لبوستات وإنستجرام وفيسبوك وتويتر بأسلوب عصري.',
  },
  {
    id: 3,
    title: 'هوية بصرية لمطعم عصري',
    image: 'https://techvillageeg.com/wp-content/uploads/2023/06/%D8%AA%D8%B5%D9%85%D9%8A%D9%85-%D9%87%D9%88%D9%8A%D8%A9-%D9%85%D8%B7%D8%B9%D9%85.webp',
    description: 'شملت الشعار، الألوان، والمنيو لمطعم وجبات سريعة.',
  },
  {
    id: 4,
    title: 'تصميم بوست انستجرام',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSSMj-jaqUXtbcO7Q9eDrH8gk7K0850sYpeQ&s',
    description: 'تصميم احترافي لحملة تسويقية على إنستجرام.',
  },
  {
    id: 5,
    title: 'ملف تعريفي لشركة ناشئة',
    image: 'https://mediaphic.com/wp-content/uploads/2022/08/1.jpg',
    description: 'تصميم بروشور إلكتروني احترافي للشركات الناشئة.',
  },
  {
    id: 6,
    title: 'تصميم إعلان ممول',
    image: 'https://jawamk.com/wp-content/uploads/2024/05/%D8%AA%D8%B5%D9%85%D9%8A%D9%85-%D8%A7%D8%B9%D9%84%D8%A7%D9%86-%D9%85%D9%85%D9%88%D9%84-%D8%B9%D9%84%D9%89-%D8%A7%D9%84%D9%81%D9%8A%D8%B3-%D8%A8%D9%88%D9%83-%D8%A3%D9%81%D8%B6%D9%84-%D8%B4%D8%B1%D9%83%D8%A9-%D8%AA%D8%B5%D9%85%D9%8A%D9%85-%D8%A7%D8%B9%D9%84%D8%A7%D9%86%D8%A7%D8%AA.png',
    description: 'تصميم إعلان جاذب للنظر لحملة ممولة على فيسبوك.',
  },
  {
  id: 9,
  title: 'تصميم انفوجرافيك توضيحي',
  image: 'https://kafiil.s3.eu-central-1.amazonaws.com/media/gig_main/fe2de9c43c52eb12ab5ead8951841730/c/ca2bfc864c4e22661fae9a6456327b37-large.jpg',
  description: 'إنشاء تصميم إنفوجرافيك احترافي يعرض البيانات والمعلومات بشكل بصري جذاب.',
},
,
  {
    id: 8,
    title: 'تصميم كارت شخصي',
    image: 'https://mediaphic.com/wp-content/uploads/2020/12/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%83%D8%A7%D8%B1%D8%AA-%D8%B4%D8%AE%D8%B5%D9%8A-7.jpg',
    description: 'كارت بزنس أنيق ومميز لخبير تسويق رقمي.',
  },
  {
  id: 9,
  title: 'تصميم بوست دعائي لمنتج جديد',
  image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWb4UT_qnzzBNtYkqkX8Dc_GqmTtfhF7fLLA&s',
  description: 'إنشاء تصميم تسويقي يعرض مزايا المنتج بشكل جذاب ويحفّز الجمهور على التفاعل.',
},
  // باقي المشاريع...
];

const DesignPlatformPage = () => {
  const [modalImage, setModalImage] = useState(null); // الصورة المفتوحة

  return (
    <div className="bg-black min-h-screen text-gray-800 font-sans pt-10">
      {/* Header */}
      <header className="bg-[#ffc107] text-white py-10 px-4 text-center shadow-md">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">منصة تصميم باشتراك شهري</h1>
        <p className="mt-4 text-lg md:text-xl opacity-90 font-bold">احصل على تصاميم احترافية شهرياً بدون حدود</p>
      </header>

      {/* Introduction */}
      <section className="py-16 px-6 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">أعمالنا تتحدث عنا</h2>
        <p className="text-white text-lg leading-relaxed font-bold">
          نقدم خدمات تصميم متكاملة من شعارات، هوية بصرية، واجهات مواقع، والمزيد! إليك بعض المشاريع التي نفخر بها:
        </p>
      </section>

      {/* Projects Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6 pb-20 max-w-7xl mx-auto">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300 border border-gray-100"
          >
            <img src={project.image} alt={project.title} className="w-full h-56 object-cover" />
            <div className="p-5">
              <h3 className="text-xl font-bold mb-2 text-[#ffc107]">{project.title}</h3>
              <p className="text-gray-900 text-sm leading-relaxed font-bold">{project.description}</p>
              <button
                onClick={() => setModalImage(project.image)}
                className="text-[red] underline mt-3 block font-bold"
              >
                عرض
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Modal لعرض الصورة */}
      {modalImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          onClick={() => setModalImage(null)}
        >
          <div
            className="bg-white rounded-lg overflow-hidden shadow-lg max-w-3xl w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-2 right-2 text-black text-2xl font-bold"
              onClick={() => setModalImage(null)}
            >
              &times;
            </button>
            <img src={modalImage} alt="عرض الصورة" className="w-full h-auto" />
          </div>
        </div>
      )}

      {/* Subscription CTA */}
      <section className="bg-[#816003] text-white py-16 text-center px-6">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">اشترك الآن وابدأ رحلتك الإبداعية</h2>
        <p className="mb-6 text-lg opacity-90 font-bold">
          كل ما تحتاجه من تصميمات في مكان واحد، بسعر شهري ثابت.
        </p>
        <button className="bg-white text-[#FFC107] font-bold px-8 py-3 rounded-full text-lg shadow hover:bg-gray-100 transition-all duration-300">
          اشترك الآن
        </button>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default DesignPlatformPage;
