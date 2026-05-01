import React from "react";
import { Link } from "react-router-dom";
import Img1 from "../../assets/category/portin1.jpeg";
import Img3 from "../../assets/category/vitamins1.jpeg";
import Img4 from "../../assets/category/WeightLose.jpeg";

const categories = [
  {
    id: 1,
    name: "Vitamins",
    image: Img3,
    link: "/categories/vitamins",
  },
  {
    id: 2,
    name: "Proteins",
    image: Img1,
    link: "/categories/proteins",
  },
  {
    id: 3,
    name: "Amino Acids",
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgjySkIvFHEP8ep5B-6m8GyVkuMnShVuDjCw&s',
    link: "/categories/Amino-Acids",
  },
  {
    id: 4,
    name: "Fat Burners",
    image: 'https://images-platform.99static.com/6QTR1EDS57SXNotp1bfSyFoAl_Y=/500x500/top/smart/99designs-contests-attachments/46/46920/attachment_46920367',
    link: "/categories/Fat-Burners",
  },
];

const Categories = () => {
  return (
    <section className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-10">
          Shop by Category
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {categories.map((cat) => (
            <Link to={cat.link} key={cat.id}>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition duration-300">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-40 object-cover rounded-t-lg"
                />
                <div className="p-4 text-center">
                  <h3 className="text-lg font-semibold text-gray-700 dark:text-white">
                    {cat.name}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
