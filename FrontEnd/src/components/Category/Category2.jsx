import React from "react";
import Button from "../Shared/Button";

const Category2 = () => {
  return (
    <div className="py-8">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="col-span-2 py-10 pl-5 bg-gradient-to-r from-gray-400/90 to-gray-100/90 text-white rounded-3xl relative h-[320px] flex items-end">
            <div>
              <div className="mb-4">
                <p className="mb-[2px] text-white-400">Boost Your</p>
                <p className="text-2xl font-semibold mb-[2px]">Muscle Growth</p>
                <p className="text-4xl xl:text-5xl font-bold opacity-20 mb-2">Whey Protein</p>
                <Button
                  text="Shop Now"
                  bgColor={"bg-white"}
                  textColor={"text-primary"} 
                />
              </div>
            </div>
          </div>

          <div className="py-10 pl-5 bg-gradient-to-r from-brandGreen/90 to-brandGreen/90 text-white rounded-3xl relative h-[320px] flex items-start">
            <div>
              <div className="mb-4">
                <p className="mb-[2px] text-white">Fuel Your</p>
                <p className="text-2xl font-semibold mb-[2px]">Workout Energy</p>
                <p className="text-4xl xl:text-5xl font-bold opacity-20 mb-2">Pre-Workout</p>
                <Button
                  text="Shop Now"
                  bgColor={"bg-white"}
                  textColor={"text-brandGreen"}
                />
              </div>
            </div>
          </div>

          <div className="py-10 pl-5 bg-gradient-to-r from-brandBlue/90 to-brandBlue/90 text-white rounded-3xl relative h-[320px] flex items-start">
            <div>
              <div className="mb-4">
                <p className="mb-[2px] text-gray-400">Support Your</p>
                <p className="text-2xl font-semibold mb-[2px]">Daily Wellness</p>
                <p className="text-4xl xl:text-5xl font-bold opacity-20 mb-2">Vitamins</p>
                <Button
                  text="Shop Now"
                  bgColor={"bg-white"}
                  textColor={"text-brandBlue"}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category2;
