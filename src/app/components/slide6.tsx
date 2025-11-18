import React from "react";
import Preview from "./preview";
import Navbar from './navbar'

const Slide6 = () => {
  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      <img src="/slide_6/bg_2.webp" className="absolute inset-0 w-full h-full object-cover"/>

      <div className="absolute top-18 w-full flex justify-center z-20">
        <img src="/slide_6/text.webp" className="w-230"/>
      </div>

      <Navbar />

      <div className="absolute top-90 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <Preview />
      </div>

      <div className="absolute top-150 right-120">
        <img src="slide_2/hiasan.webp" className="w-140"/>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-15 z-20">
      <div className="rounded-full border border-red-400 p-3">
        <a href="https://x.com/HonkaiImpact3rd" target="blank">
        <img src="/slide_6/x.svg" className="w-10" />
        </a>
      </div>
      <div className="rounded-full border border-red-400 p-3">
        <a href="https://www.youtube.com/channel/UCko6H6LokKM__B03i5_vBQQ" target="blank">
        <img src="/slide_6/youtube.svg" className="w-10" />
        </a>
      </div>
      <div className="rounded-full border border-red-400 p-3">
        <a href="https://www.instagram.com/honkaiimpact3rd/" target="blank">
        <img src="/slide_6/instagram.svg" className="w-10" />
        </a>
      </div>
      <div className="rounded-full border border-red-400 p-3">
        <a href="https://www.facebook.com/global.honkaiimpact/" target="blank">
        <img src="/slide_6/facebook.svg" className="w-10" />
        </a>
      </div>
      <div className="rounded-full border border-red-400 p-3">
        <a href="https://discord.com/invite/hi3" target="blank">
        <img src="/slide_6/discord.svg" className="w-10" />
        </a>
      </div>
      <div className="rounded-full border border-red-400 p-3">
        <a href="https://www.hoyolab.com/home?utm_source=component&utm_id=1" target="blank">
        <img src="/slide_6/mihoyo.svg" className="w-10" />
        </a>
      </div>
      </div>
    </div>
  );
};

export default Slide6;
