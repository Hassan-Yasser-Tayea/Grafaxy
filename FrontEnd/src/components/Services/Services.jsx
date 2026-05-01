import React from "react"; 
import {
  FaCarSide,
  FaHeadphonesAlt,
  FaWallet,
  FaCheckCircle,
} from "react-icons/fa";    

import { FaBolt, FaThumbsUp, FaCreditCard, FaHeadset } from "react-icons/fa";

const ServiceData = [
  {
    id: 1,
    icon: <FaBolt className="text-4xl md:text-5xl text-[#ffc107]" />,
    title: "تسليم سريع",
    description: "تصميماتك توصلك خلال 24 إلى 48 ساعة",
  },
  {
    id: 2,
    icon: <FaThumbsUp className="text-4xl md:text-5xl text-[#ffc107]" />,
    title: "جودة مضمونة",
    description: "تصاميم احترافية ومراجعات غير محدودة",
  },
  {
    id: 3,
    icon: <FaCreditCard className="text-4xl md:text-5xl text-[#ffc107]" />,
    title: "دفع آمن وسهل",
    description: "نقبل الدفع ببطاقات متعددة ومحافظ إلكترونية",
  },
  {
    id: 4,
    icon: <FaHeadset className="text-4xl md:text-5xl text-[#ffc107]" />,
    title: "دعم فني 24/7",
    description: "مساعدين جاهزين لأي استفسار أو مشكلة",
  },
];


const Services = () => {
  return (
    <div className="container">
      <div className="container my-14 md:my-20" >
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 gap-y-8">
    {ServiceData.map((data) => (
      <div className="flex flex-col items-start sm:flex-row gap-4 text-[white]" key={data.id}>
        {data.icon}
        <div>
          <h1 className="lg:text-xl font-bold">{data.title}</h1>
          <h1 className="text-[#ffc107] text-sm ">{data.description}</h1>
        </div>
      </div>
    ))}
  </div>
</div>
    </div>
  );
};

export default Services;