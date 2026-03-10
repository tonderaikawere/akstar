"use client";
import React from "react";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import Link from "next/link";
import '../components/styles.css'

const HeroSection = () => {
  return (
    <section id="home" className="h-[100vh] flex justify-center hero items-center relative md:h-[55vh] xl:h-[100vh]">
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/10" />
      <div className="relative grid px-5 md:px-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="col-span-8  text-center sm:text-center "
        >
          <p className="text-red-200/90 text-xs font-semibold tracking-[0.35em] uppercase mb-4">
            Bulawayo, Zimbabwe
          </p>
          <h1 className="text-white mb-4 text-[34px] md:text-[52px] sm:text-[44px] lg:leading-tight xl:m-0 font-[900] tracking-tight">
            <TypeAnimation
              sequence={["Welcome to AK STAR", 1200, "Taste the Difference", 1200]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </h1>
          <p className="text-white/80 text-base sm:text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            A warm, modern dining experience with fresh flavours and unforgettable
            favourites.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/#contact"
              className="px-7 inline-block rounded-full py-3 w-full sm:w-fit bg-red-600 hover:bg-red-500 text-white font-semibold tracking-wide shadow-lg shadow-black/30 transition-colors"
            >
              Reservation
            </Link>
            <Link
              href="/#menu"
              className="px-7 inline-block rounded-full py-3 w-full sm:w-fit border border-white/30 text-white font-semibold tracking-wide hover:bg-white/10 transition-colors"
            >
              View Menu
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
