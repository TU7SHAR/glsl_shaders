import React from "react";

function page() {
  return (
    <div className="fixed top-0 left-0 w-full h-screen z-10 flex pointer-events-none p-6 md:p-10">
      <div className="pointer-events-auto ">
        <h1
          className="text-[7vw] font-sans font-thin leading-[0.8] tracking-tighter select-none [writing-mode:vertical-lr] mt-[-3vh] text-white/20 bg-[#7f16c14f] p-10"
          style={{ WebkitTextStroke: "1.5px gray" }}
        >
          Drish.InfoTech
        </h1>
      </div>
    </div>
  );
}

export default page;
