import React from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

const BlueHero = () => {
  return (
    <section className="relative w-full bg-white text-[#7f16c1] z-20 px-15 py-15">
      <div className="">
        <div className="pb-10 md:pb-20 py-4 border-t border-white">
          <h2 className="text-3xl md:text-[2.5rem] font-bold">
            Beginnings: The Internship at Drish Infotech!
          </h2>
        </div>

        {/* Content Grid - Force a minimum height here */}
        <div className=" grid grid-cols-1 md:grid-cols-2 border-t border-[#7f16c1] min-h-150">
          <div className="relative w-full h-full min-h-100 p-5 border-r border-[#7f16c1] ">
            <div className="relative w-full h-full">
              <Image
                src="/blueheroleft.jpg"
                fill
                className="object-cover"
                alt="Art"
              />
            </div>
          </div>

          {/* Right: Text Section with internal padding */}
          <div className="flex flex-col p-6">
            <span className="text-4xl  leading-relaxed mb-10">
              <p className="">
                Mission: To close the gap between businesses and their target
                markets through high-quality products that add measurable value.
              </p>
              <p>
                Values: Integrity, transparency, pursuit of excellence, and
                cost-consciousness
              </p>
            </span>
            <button className="text-xl font-bold tracking-tight leading-tight hover:underline transition-duration-300 w-fit pb-1 ">
              Explore the Exhibition
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlueHero;
