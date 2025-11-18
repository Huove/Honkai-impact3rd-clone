import React from "react";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="relative bg-black text-gray-400 py-10 flex flex-col items-center">
      <div className="mb-6">
        <Image src="/footer/logo.webp" alt="logo hoyo" className="h-auto w-35" />
      </div>

      <nav className="mb-6">
        <ul className="flex flex-wrap justify-center space-x-6 text-sm">
          <li><a href="https://honkaiimpact3.hoyoverse.com/global/en-us/privacy" target="blank" className="hover:underline">Privacy Policy</a></li>
          <li><a href="https://honkaiimpact3.hoyoverse.com/global/en-us/terms" target="blank" className="hover:underline">Terms of Service</a></li>
          <li><a href="https://www.hoyoverse.com/id-id/about-us?utm_source=HI3rd&utm_medium=footer" target="blank" className="hover:underline">About Us</a></li>
          <li><a href="mailto:honkai3rd_global@hoyoverse.com" className="hover:underline">Contact Us</a></li>
          <li><a href="https://cs.hoyoverse.com/static/hoyoverse-new-csc-service-hall-fe/index.html?page_id=19&login_type=visitor&game_biz=platform_hyvpass&lang=en-us&utm_source=HI3rd&utm_medium=footer#/home" target="blank" className="hover:underline">Help Center</a></li>
        </ul>
      </nav>

      <div className="mb-4">
        <a href="https://www.hoyoverse.com/id-id/?utm_source=HI3rd&utm_medium=footer" target="blank">
        <Image src="/footer/hoyo.png" alt='logo hoyo' className="h-auto w-80" />
        </a>
      </div>

      <p className="text-xs text-white">
        Copyright © COGNOSPHERE. All Rights Reserved.
      </p>

    </footer>
  );
};

export default Footer;
