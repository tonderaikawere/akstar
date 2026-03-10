import Image from "next/image";
import React from "react";
import img1 from "../../../public/images/menu_1.jpg";
import img2 from "../../../public/images/menu_2.jpg";
import img3 from "../../../public/images/menu_3.jpg";

const FirstCards = ({ img, title, price, summary,  but }) => {
  return (
    <li className="w-full pb-5">
      <a href="/#news" className="w-full cursor-pointer block group">
        <Image
          src={img}
          alt={title}
          className="w-full h-auto rounded-2xl transition-transform duration-300 group-hover:scale-[1.02]"
          priority
          sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 50vw"
        />
      </a>
      <div className="text bg-white/80 backdrop-blur text-center py-6 lg:py-5 px-6 rounded-2xl -mt-6 mx-3 shadow-lg shadow-black/10 ring-1 ring-black/5">
        <a href="/" target="_blank" className="">
          <h5 className="text-xl font-bold  my-4">{title}</h5>
        </a>
        <p className="text-black/60 mb-4 text-sm leading-relaxed">{summary}</p>

        <a
          href="/#contact"
          className="justify-center inline-flex my-5 px-6 py-2.5 w-fit m-auto bg-black text-white rounded-full
                hover:bg-black/90 text-sm font-semibold tracking-wide transition-colors"
        >
          {but}
        </a>
      </div>
    </li>
  );
};

const News = () => {
  return (
    <section id="news" className="bg-white/60 xl:mt-20 py-14 px-4 md:pt-16">
      <h2 className="text-center text-3xl sm:text-4xl font-bold text-black mt-3 mb-5">
        News
      </h2>
      <p className="text-center text-black/60 max-w-2xl mx-auto">
        Updates, announcements, and highlights.
      </p>
      <div className="mt-10 px-2 grid gap-8 lg:grid-cols-3 list-none max-w-6xl mx-auto">
        <FirstCards
          img={img1}
          title="We Have Dilecious Food"
          summary="Fresh updates and highlights from the kitchen and the team."
          but="Read More"
        />
        <FirstCards
          img={img2}
          title="Chef Special Menu"
          summary="A closer look at featured dishes and seasonal selections."
          but="Read More"
        />
        <FirstCards
          img={img3}
          title="Merriage Celebrations"
          summary="Announcements and event moments worth sharing."
          but="Read More"
        />
      </div>
    </section>
  );
};

export default News;
