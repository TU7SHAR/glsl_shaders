import React from "react";
import Image from "next/image";

const ExploreOurWork = () => {
  return (
    <section className="relative z-50 w-full bg-[#7f16c1] text-black font-sans">
      {/* 1. Section Header with Global Blue Link */}
      <div className="px-6 md:px-24 pt-8 flex justify-between ">
        <div className="border-t border-black flex justify-between w-full pt-4">
          <h2 className="text-4xl md:text-[32px] font-bold tracking-tight">
            Explore Our Work
          </h2>
          <a
            href="#"
            className="text-[#1649C1] text-[14px] font-bold hover:underline mb-1"
          >
            All Projects & Initiatives
          </a>
        </div>
      </div>

      {/* 2. Featured Initiative Grid */}
      <div className=" px-6 md:px-24 pt-10 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-gray-200 pt-6">
          {/* Left: Featured Image */}
          <div className="border-r border-gray-300 pr-6">
            <div className="relative aspect-3/2 w-full bg-gray-100 overflow-hidden">
              <Image
                src="/cameraman.jpg" // Use the image from image_2929f9.jpg
                alt="Black Visual Arts Archives"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: Feature Details */}
          <div className="flex flex-col ">
            <h3 className="text-2xl font-bold mb-4">
              Black Visual Arts Archives
            </h3>
            <p className="text-xl text-gray-700 leading-relaxed mb-8 ">
              Enhancing access and visibility of collections related to Black
              artists
            </p>

            <a
              href="#"
              className="text-[#1649C1] text-[15px] font-medium hover:underline flex items-center gap-1"
            >
              Learn about this initiative
            </a>
          </div>
        </div>{" "}
      </div>

      {/* 3. Bottom Global Separator */}
      <div className="w-full border-t border-gray-200" />
    </section>
  );
};

export default ExploreOurWork;
