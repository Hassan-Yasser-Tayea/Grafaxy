import React from "react";
import Button from "../Shared/Button";

const Category = () => {
  return (
    <div className="py-8">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="py-10 pl-5 bg-gradient-to-r from-black/90 to-black/70 text-white rounded-3xl relative h-[320px] flex items-end">
            <div>
              <div className="mb-4">
                <p className="mb-[2px] text-gray-400">Stay Fit</p>
                <p className="text-2xl font-semibold mb-[2px]">With</p>
                <p className="text-4xl xl:text-5xl font-bold opacity-20 mb-2">Protein</p>
                <Button
                  text="Browse"
                  bgColor={"bg-primary"}
                  textColor={"text-white"}
                />
              </div>
            </div>
           
          </div>

          <div className="py-10 pl-5 bg-gradient-to-r from-brandYellow/90 to-brandYellow/70 text-white rounded-3xl relative h-[320px] flex items-end">
            <div>
              <div className="mb-4">
                <p className="mb-[2px] text-gray-400">Boost</p>
                <p className="text-2xl font-semibold mb-[2px]">Your Energy</p>
                <p className="text-4xl xl:text-5xl font-bold opacity-20 mb-2">Vitamins</p>
                <Button
                  text="Browse"
                  bgColor={"bg-white"}
                  textColor={"text-brandYellow"}
                />
              </div>
            </div>
          </div>

          <div className="col-span-2 py-10 pl-5 bg-gradient-to-r from-primary/90 to-primary/70 text-white rounded-3xl relative h-[320px] flex items-end">
            <div>
              <div className="mb-4">
                <p className="mb-[2px] text-gray-400">Complete</p>
                <p className="text-2xl font-semibold mb-[2px]">Your Wellness</p>
                <p className="text-4xl xl:text-5xl font-bold opacity-20 mb-2">Health Pack</p>
                <Button
                  text="Browse"
                  bgColor={"bg-white"}
                  textColor={"text-primary"} 
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
