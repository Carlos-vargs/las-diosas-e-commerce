import React from "react";

const brandItems = [
  {
    id: 1,
    src: "img/brand/brand_01.webp",
    alt: "brand",
    extraClasses: "",
  },
];

export default function BrandSection() {
  return (
    <div className="brand-area">
      <div className="container mx-auto">
        <div className="flex flex-wrap">
          <div className="w-full ">
            <div className="brand-title text-center mb-12">
              <p className="title">Alianzas que nos fortalecen</p>
            </div>
          </div>
        </div>
        <div className="flex gap-4 justify-center">
          {brandItems.map((item) => (
            <div key={item.id} className="w-7/12 md:w-2/5 lg:w-1/4">
              <div className="brand-item">
                <a href="#">
                  <img
                    width="624"
                    height="93"
                    src={item.src}
                    className={`${item.extraClasses}`}
                    alt={item.alt}
                  />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
