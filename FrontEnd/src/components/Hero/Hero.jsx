import React from "react";
import Slider from "react-slick";
import Image1 from "../../assets/category/suppliments.jpeg"; 
import Image2 from "../../assets/category/proten.webp";
import Image3 from "../../assets/category/vitimans.jpeg";

import Button from "../Shared/Button";
import {useNavigate } from "react-router-dom";
const HeroData = [
  {
    id: 1,
    img: Image1,
    subtitle: "تصاميم احترافية باشتراك شهري",
    title: "خليك مركز في شغلك",
    title2: "!وسيـب علينا التصاميم",
  },
  {
    id: 2,
    img: Image2,
    subtitle: "تصميمات جاهزة خلال 24 ساعة",
    title: "محتاج تصميم؟",
    title2: "إحنا جاهزين نخدمك بسرعة واحترافية",
  },
  {
    id: 3,
    img: Image3,
    subtitle: "خدمة بدون التزام طويل",
    title: "بدون عقود،",
    title2: "بس اشتراك شهري مريح وسهل",
  }
];


const Hero = () => {
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 800,
    slidesToScroll: 1,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
  };

const navigate = useNavigate();
  const handleClick = () => {
   navigate("/contact");
  };
  return (
    <div className="pt-0 sm:pt-0">
      <div className="overflow-hidden rounded-3xl min-h-[550px] sm:min-h-[650px] bg-[#816003] flex justify-center items-center">
        <div className="container pb-8 sm:pb-0">
          <Slider {...settings}>
            {HeroData.map((data) => (
              <div key={data.id}>
                <div className="grid grid-cols-1 sm:grid-cols-2">
                  <div className="flex flex-col justify-center gap-4 sm:pl-3 pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1 relative z-10">
                    <h1 className="text-2xl sm:text-6xl lg:text-2xl font-bold text-[#ffffff]">
                      {data.subtitle}
                    </h1>
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#ffffff]">
                      {data.title}
                    </h1>
                    <h1 className="text-5xl uppercase text-white dark:text-white/5 sm:text-[80px] md:text-[100px] xl:text-[50px] font-bold">
                      {data.title2}
                    </h1>
                            <Button
                    onClick={handleClick}
                    text="شوف الباقات"
                    bgColor="bg-[#FFC107]"
                    textColor="text-white"
                      />
                  </div>
                  <div className="order-1 sm:order-2">
                    <div>
                      
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Hero;
