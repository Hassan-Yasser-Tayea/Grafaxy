import React from 'react';

const blogPosts = [
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
    date: 'May 15, 2025',
    author: 'Admin',
    title: 'إزاي تختار الباقة المناسبة لتصميماتك؟',
    description:
      'اختيار الباقة الصح بيعتمد على احتياجاتك في التصميم وعدد المشاريع اللي هتنفذها شهرياً. بنقدم باقات مرنة تناسب المبتدئين والمحترفين.',
    delay: 0,
  },
  {
    id: 2,
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    date: 'May 18, 2025',
    author: 'Admin',
    title: 'أفضل الأدوات في فوتوشوب لزيادة إنتاجيتك',
    description:
      'تعرف على أهم الأدوات والفلاتر اللي هتسهل عليك شغلك وتسرع من عملية التصميم في فوتوشوب.',
    delay: 200,
  },
  {
    id: 3,
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPOBv35lZGJSOcRiTECqtkss878SUb7pKKyr2IdEDBL3HkAz81GLL5CHXUa2qXFRZYc9w&usqp=CAU',
    date: 'May 20, 2025',
    author: 'Admin',
    title: 'هل الاشتراك الشهري في المنصة يستاهل؟',
    description:
      'تعرف على مزايا الاشتراك الشهري عندنا، من تحديثات مستمرة، دعم فني، وصول لمكتبة ضخمة من التصاميم الجاهزة، وحلول تساعدك تطور مهاراتك.',
    delay: 400,
  },
];

const Blog = () => {
  return (
    <section className="my-12 bg-[#020000] dark:bg-gray-900 py-12">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 max-w-xl mx-auto space-y-2">
          <h2 className="text-3xl font-bold lg:text-4xl text-[#ffffff] dark:text-white">
            أسئلة متكررة عن منصة التصاميم
          </h2>
          <p className="text-white font-bold dark:text-gray-400">
            هنا هتلاقي أهم الأسئلة اللي بتدور في بالك عن الاشتراك والتصميم
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              data-aos="fade-up"
              data-aos-delay={post.delay}
              className="bg-[#ffc107] dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-56 object-cover"
                loading="lazy"
              />
              <div className="p-6 space-y-3">
                <p className="text-xs text-white font-bold dark:text-gray-400">
                  {post.date} &nbsp;&middot;&nbsp; {post.author}
                </p>
                <h3 className="font-semibold text-lg text-white dark:text-white line-clamp-1">
                  {post.title}
                </h3>
                <p className="text-white dark:text-gray-300 font-bold text-sm line-clamp-3">
                  {post.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
