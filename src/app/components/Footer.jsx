import React from "react";
import Facebook from "../../../public/svgs/facebook.svg";
import Twit from "../../../public/svgs/twitter.svg";
import Insta from "../../../public/svgs/instagram.svg";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="footer bg-black text-white">
      <div className="container py-12 px-5 xl:px-20 xl:py-20 lg:px-9 xl:m-auto">
        <div className="grid gap-10 md:grid-cols-3 md:gap-14 lg:grid-cols-4 pb-8 border-b border-white/10">
          <div className=" xl:w-3/5">
            <h6 className="text-white pb-3 text-xs font-semibold tracking-[0.25em]">ABOUT</h6>
            <p className="text-white/60 pb-4 leading-relaxed">
              Based in Bulawayo, Zimbabwe. For enquiries and collaborations,
              reach out at tondekawere@gmail.com.
            </p>
          </div>
          <div className="xl:w-[24%]">
            <h6 className="text-white pb-3 text-xs font-semibold tracking-[0.25em]">THE RESTAURANT</h6>
            <ul className="d-grid">
              <li>
                <a href="#" className="text-white/60 hover:text-red-300 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-red-300 transition-colors">
                  Chefs
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-red-300 transition-colors">
                  Events
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-red-300 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div className="xl:w-1/5">
            <h6 className="text-white pb-3 text-xs font-semibold tracking-[0.25em]">LINKS</h6>
            <ul className="d-grid">
              <li>
                <a href="#" className="text-white/60 hover:text-red-300 transition-colors">
                  Foods
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-red-300 transition-colors">
                  Drinks
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-red-300 transition-colors">
                  Breakfast
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-red-300 transition-colors">
                  Brunch
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-red-300 transition-colors">
                  Dinner
                </a>
              </li>
            </ul>
          </div>
          <div className="xl:w-1/5">
            <h6 className="text-white pb-3 text-xs font-semibold tracking-[0.25em]">EXPLORE</h6>
            <ul className="d-grid">
              <li>
                <a href="#" className="text-white/60 hover:text-red-300 transition-colors">
                  Foods
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-red-300 transition-colors">
                  Drinks
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-red-300 transition-colors">
                  Breakfast
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-red-300 transition-colors">
                  Brunch
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-red-300 transition-colors">
                  Dinner
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="socials flex justify-center mt-8 flex-row gap-3">
          <a
            href="github.com"
            target={"_blank"}
            className="w-9 h-9 p-2 bg-white/10 hover:bg-white/15 rounded-full transition-colors"
          >
            <Image src={Twit} alt="Github Icon" />
          </a>
          <a
            href="github.com"
            target={"_blank"}
            className="w-9 h-9 p-2 bg-white/10 hover:bg-white/15 rounded-full transition-colors"
          >
            <Image src={Facebook} alt="Github Icon" />
          </a>
          <a
            href="linkedin.com"
            target={"_blank"}
            className="w-9 h-9 p-2 bg-white/10 hover:bg-white/15 rounded-full transition-colors"
          >
            <Image src={Insta} alt="Linkedin Icon" />
          </a>
        </div>
        <p className="text-white/50 pt-6 text-center text-sm">
          © {new Date().getFullYear()} All rights reserved | Developed by Tonde
        </p>
      </div>
    </footer>
  );
};

export default Footer;
