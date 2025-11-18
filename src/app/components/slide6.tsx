import React from "react";
import Preview from "./preview";
import Navbar from './navbar'
import Image from "next/image";

const Slide6 = () => {
  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      <Image src="/slide_6/bg_2.webp" alt="background" className="absolute inset-0 w-full h-full object-cover"/>

      <div className="absolute top-18 w-full flex justify-center z-20">
        <Image src="/slide_6/text.webp" alt="text" className="w-230"/>
      </div>

      <Navbar />

      <div className="absolute top-90 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <Preview />
      </div>

      <div className="absolute top-150 right-120">
        <Image src="slide_2/hiasan.webp" alt="decor" className="w-140"/>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-15 z-20">
      <div className="rounded-full border border-red-400 p-3">
        <a href="https://x.com/HonkaiImpact3rd" target="blank">
        <Image src="/slide_6/x.svg" alt="twit" className="w-10" />
        </a>
      </div>
      <div className="rounded-full border border-red-400 p-3">
        <a href="https://www.youtube.com/channel/UCko6H6LokKM__B03i5_vBQQ" target="blank">
        <Image src="/slide_6/youtube.svg" alt="YT" className="w-10" />
        </a>
      </div>
      <div className="rounded-full border border-red-400 p-3">
        <a href="https://www.instagram.com/honkaiimpact3rd/" target="blank">
        <Image src="/slide_6/instagram.svg" alt="IG" className="w-10" />
        </a>
      </div>
      <div className="rounded-full border border-red-400 p-3">
        <a href="https://www.facebook.com/global.honkaiimpact/" target="blank">
        <Image src="/slide_6/facebook.svg" alt="FB" className="w-10" />
        </a>
      </div>
      <div className="rounded-full border border-red-400 p-3">
        <a href="https://discord.com/invite/hi3" target="blank">
        <Image src="/slide_6/discord.svg" alt="DC" className="w-10" />
        </a>
      </div>
      <div className="rounded-full border border-red-400 p-3">
        <a href="https://www.hoyolab.com/home?utm_source=component&utm_id=1" target="blank">
        <Image src="/slide_6/mihoyo.svg" alt="ofc web" className="w-10" />
        </a>
      </div>
      </div>
    </div>
  );
};

export default Slide6;
