"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";



const AboutSection = () => {
  return (
    <section className="text-black" id="about">
      <div className="md:grid md:grid-cols-2 gap-10 items-start py-6 sm:py-10 xl:gap-16">
        <div className="mt-4 md:mt-0 text-left flex flex-col h-full">
          <h4 className="text-xs font-semibold tracking-[0.25em] text-red-700 mb-4">
            OUR STORY
          </h4>
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
            Welcome
          </h2>
          <p className="text-base mb-5 text-black/70 leading-relaxed">
            Welcome to my site. I’m Tonderai Kawere, based in Bulawayo,
            Zimbabwe.
          </p>
          <p className="text-base text-black/70 leading-relaxed">
            Explore the menu, gallery, and updates below, and feel free to reach
            out anytime using the contact section.
          </p>
          <div>
            <Link
              href="/#contact"
              className="justify-center inline-flex my-6 px-6 py-3 w-full sm:w-fit rounded-full bg-black text-white text-sm font-semibold tracking-wide hover:bg-black/90 transition-colors"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
        <Image
          src="/images/about_img_1.jpg"
          width={600}
          alt="images"
          height={800}
          className="rounded-2xl md:h-[40vh] lg:h-[44vh] object-cover xl:h-[56vh] shadow-lg shadow-black/10 ring-1 ring-black/5"
        />
      </div>
    </section>
  );
};

export default AboutSection;
