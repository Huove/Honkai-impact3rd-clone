import React from "react";
import Navbar from "./navbar";

const Slide4 = () => {
  return (
    <div className="relative w-full min-h-screen overflow-hidden flex flex-col items-center justify-center">
      <img src="/slide_4/bg_2.webp" className="absolute inset-0 w-full h-full object-cover"/>

        <Navbar />

      <div className="relative flex flex-col items-center z-10 pb-15">
        <img src="/slide_4/text.webp" className="w-230"/>

        <img src="/slide_4/bg.webp" className="w-250 max-w-full"/>

        <div className="absolute bottom-5 flex justify-between min-w-10/12 px-8">
          <div className="text-center pl-10 pb-1">
            <h2 className="font-bold text-lg text-amber-800">Roseate Summer</h2>
            <br />
            <p className="text-sm text-amber-100">
              For Mad Pleasure: Shadowbringer
            </p>
          </div>

          <div className="text-center pr-6">
            <h2 className="font-bold text-lg text-amber-800">At Your Service</h2>
            <br />
            <p className="text-sm text-amber-100">
              For Lone Destruction: Shadowchaser
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slide4;
