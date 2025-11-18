"use client";
import Image from "next/image";

import React, { useState } from "react";
import Navbar from "./navbar";

const Slide5 = () => {
  const [selected, setSelected] = useState<"ellisia" | "selee">("ellisia");

  const content = {
    ellisia: {
      title: "Assemble! Summer Friendship Resort",
      desc: `A heart-throbbing game and a light-hearted <br />adventure await.Have a summer filled with miracles <br />at the Golden Courtyard! <br />"Welcome to the World of Love created by a genius <br />designer! Are you ready for a su... Yes, a surprise?"`,
      reward: "Play the new featured event to get Mad",
      bg: "/slide_5/bg.webp",
    },
    selee: {
      title: "Yet the Stars Still Sparkle",
      desc: `As a mist veils the lake, she waits for the ripples to <br />calm, so her hands can cup the reflections of stars.`,
      reward: `Play Part 2 Chapter IX Interlude to get <br />Crystal, Source Prisms, and more!`,
      bg: "/slide_5/seleebg.webp",
    },
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      <div className="absolute w-full min-h-screen overflow-hidden">
        <Image src="/slide_5/bg_2.webp" alt="backgorund" className="absolute inset-0 w-full h-full object-cover"/>
      </div>

      <Navbar />

      <div className="relative left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
        <div>
          <Image src="/slide_5/text.webp" className="w-230 mt-10" alt="text" />
        </div>

        <div className="relative">
          <Image src={content[selected].bg} alt="..." className="w-270 max-w-full relative -top-10"/>

          {/* Ellisia */}
          <Image src="/slide_5/ellisia.webp" alt="ellisya" className={`absolute -left-6 top-35 w-28 cursor-pointer transition-transform 
          ${selected === "ellisia" ? "scale-110" : "opacity-70"}`} onClick={() => setSelected("ellisia")}/>

          {/* Selee */}
          <Image src="/slide_5/selee.webp" alt="selee" className={`absolute -left-6 top-70 w-28 cursor-pointer transition-transform 
              ${selected === "selee" ? "scale-110" : "opacity-70"}`} onClick={() => setSelected("selee")}/>
        </div>

        <div className="absolute left-90 top-55 w-[420px] text-left">
          <span className="bg-red-700 text-amber-100 px-3 py-1 rounded-full font-bold">
            New Featured Event
          </span>

          <h2 className="text-xl font-bold text-gray-800 mt-4">
            {content[selected].title}
          </h2>

          <Image src="/slide_3/hiasan.webp" className="w-100 mt-3" alt="hiasan" />

          <p className="mt-4 text-gray-700 leading-relaxed text-base" dangerouslySetInnerHTML={{ __html: content[selected].desc }}/>

          <p className="mt-4 font-semibold text-gray-900" dangerouslySetInnerHTML={{ __html: content[selected].reward }}/>
        </div>
      </div>
    </div>
  );
};

export default Slide5;
