"use client";
import Link from "next/link";
import React, { useState } from "react";
import NavLink from "./NavLink";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import MenuOverlay from "./MenuOverlay";

const navLinks = [
  {
    title: "HOME",
    path: "#home",
  },
  {
    title: "ABOUT",
    path: "#about",
  },
  {
    title: "OFFER",
    path: "#offer",
  },
  {
    title: "MENU",
    path: "#menu",
  },
  {
    title: "GALLERY",
    path: "#gallery",
  },
  {
    title: "CONTACT",
    path: "#contact",
  },
];

const Navbar = () => {
  const [navbarOpen, setNavbarOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-20 bg-black/60 backdrop-blur-md border-b border-white/10">
      <div className="flex container lg:py-4 xl:py-5 flex-wrap items-center justify-between mx-auto px-4 py-3">
        <Link
          href={"/"}
          className="text-white font-semibold tracking-[0.35em] text-sm sm:text-base"
        >
          AK STAR
        </Link>
        <div className="mobile-menu block lg:hidden">
          {!navbarOpen ? (
            <button
              onClick={() => setNavbarOpen(true)}
              className="flex items-center px-3 py-2 rounded-md border border-white/20 text-white/90 hover:text-white hover:border-white/40 hover:bg-white/5 transition-colors"
            >
              <Bars3Icon className="h-5 w-5" />
            </button>
          ) : (
            <button
              onClick={() => setNavbarOpen(false)}
              className="flex items-center px-3 py-2 rounded-md border border-white/20 text-white/90 hover:text-white hover:border-white/40 hover:bg-white/5 transition-colors"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          )}
        </div>
        <div className="menu hidden  lg:block lg:w-auto" id="navbar">
          <ul className="flex p-4 lg:p-0 lg:flex-row lg:space-x-8 mt-0">
            {navLinks.map((link, index) => (
              <li key={index}>
                <NavLink href={link.path} title={link.title} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      {navbarOpen ? <MenuOverlay links={navLinks} /> : null}
    </nav>
  );
};

export default Navbar;
