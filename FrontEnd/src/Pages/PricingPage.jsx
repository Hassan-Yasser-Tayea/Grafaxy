import React, { useEffect, useState } from "react";
import Footer from "../components/Footer/Footer";
import { NavLink } from "react-router-dom";


const PricingPage = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  const icons = {
    design: "https://www.svgrepo.com/show/178870/paint-brush-art.svg",
    time: "https://www.svgrepo.com/show/530652/clock.svg",
    revisions: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeOfQ_QZMGqpliAnD-0suHVMXaIFQKaZBIig&s",
  };

  useEffect(() => {
    const BASE_URL = import.meta.env.VITE_API_BASE_URL;
    fetch(`${BASE_URL}/api/SubscriptionPlans/all`)
      .then((res) => res.json())
      .then((data) => {
        setPlans(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching plans:", error);
        setLoading(false);
      });
  }, []);


function greet(name) {
 alert(`Hello, ${name}!`);
}

  return (
    <div
      className="min-h-screen bg-[#020000] py-12 px-4 sm:px-6 lg:px-20 pt-[80px]"
      dir="rtl"
    >
      <header className="max-w-5xl mx-auto text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 text-[#ffffff]">
          خطط التسعير
        </h1>
        <p className="text-lg sm:text-xl text-[#ffffff] font-bold">
          اختر الباقة المناسبة لمشروعك من حيث السعر والوقت وعدد التصاميم.
        </p>
      </header>

      {loading ? (
        <p className="text-center text-white font-bold text-lg">جاري تحميل الخطط...</p>
      ) : (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={plan.planID}
              className={`flex flex-col justify-between rounded-3xl p-6 shadow-lg transition-all duration-300 ${
                index === 1
                  ? "bg-[#ffc107] text-white scale-105 ring-4 ring-purple-300"
                  : "bg-white border border-gray-200 text-[#ffc107] hover:shadow-2xl"
              }`}
            >
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold">{plan.planName}</h3>
              
                <div className="py-6">
                  <h2 className="text-4xl font-extrabold">{plan.price} جنيه</h2>
                </div>
                  <p className="text-sm font-medium mt-2 opacity-80">
                  {plan.unlimitedDesigns ? "تصاميم غير محدودة" : `حتى ${plan.maxDesigns} تصميم`}
                </p>
              </div>

              <div className="text-center">
                <p className="mb-4 text-base">تشمل هذه الباقة:</p>
                <ul className="space-y-3 text-sm sm:text-base">
                  <li className="flex items-center justify-center gap-2">
                    <img src={icons.design} className="w-5 h-5" alt="" />
                    <span>{plan.unlimitedDesigns ? "تصاميم غير محدودة" : `عدد ${plan.maxDesigns} تصميم`}</span>
                  </li>
                  <li className="flex items-center justify-center gap-2">
                    <img src={icons.time} className="w-5 h-5" alt="" />
                    <span>التسليم خلال {plan.deliveryTimeRange} ساعة</span>
                  </li>
                  <li className="flex items-center justify-center gap-2">
                    <img src={icons.revisions} className="w-5 h-5" alt="" />
                    <span>{plan.unlimitedRevisions ? "تعديلات غير محدودة" : `${plan.maxRevisions} تعديلات`}</span>
                  </li>
                </ul>
              </div>
              <button onClick={() => {window.localStorage.setItem("SelectedPlan", JSON.stringify(plan));}}>
                   <NavLink
                to="/payment"
                className={`mt-10 mb-2 w-full block text-center rounded-xl py-3 font-semibold transition-all duration-200 ${
                  index === 1
                    ? "bg-white text-[#ffc107] hover:bg-[#020000]"
                    : "bg-[#ffc107] text-white hover:bg-[#020000]"
                }`}
              >
                إبدأ الآن
              </NavLink>
              </button>
             
            </div>
          ))}
        </section>
      )}

      <p className="max-w-4xl mx-auto mt-16 text-center text-sm sm:text-base text-[#ffffff] font-bold">
        *الأسعار تشمل التصاميم فقط، ويمكنك طلب خدمات إضافية بمقابل.
      </p>

      <Footer />
    </div>
  );
};

export default PricingPage;
