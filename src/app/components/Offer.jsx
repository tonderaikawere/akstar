import Image from 'next/image';
import React from 'react'
import img1 from "../../../public/images/offer_1.jpg"
import img2 from "../../../public/images/offer_2.jpg.webp"
import img3 from "../../../public/images/offer_3.jpg"


const FirstCards = ({ img, title, price, summary, link, but }) => {
  return (
    <li className="w-full pb-5">
      <a href="/#menu" className="w-full cursor-pointer block group">
        <Image
          src={img}
          alt={title}
          className="w-full h-auto rounded-2xl transition-transform duration-300 group-hover:scale-[1.02]"
          priority
          sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 50vw"
        />
      </a>
      <div className="text bg-white/80 backdrop-blur text-center py-6 lg:py-5 px-6 rounded-2xl -mt-6 mx-3 shadow-lg shadow-black/10 ring-1 ring-black/5">
        <span className="text-red-700 font-semibold tracking-wide">{price}</span>
        <a href="/" target="_blank" className="">
          <h5 className="text-xl font-bold my-4">{title}</h5>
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


const Offer = () => {
  return (
    <section id='offer' className="bg-white/60 py-14 px-4 md:pt-16">
      <h5 className="text-center text-xs font-semibold tracking-[0.25em] text-red-700">
        OUR OFFERS
      </h5>
      <h2 className="text-center text-3xl sm:text-4xl font-bold text-black mt-3 mb-5">
        Our Offer This Summer
      </h2>
      <p className="text-center text-black/60 max-w-2xl mx-auto">
        Seasonal favourites and popular picks.
      </p>
      <div className="mt-10 px-2 grid gap-8 lg:grid-cols-3 list-none max-w-6xl mx-auto">
        <FirstCards
          img={img1}
          price="$19.50"
          title="Beef with Sausage"
          summary="A flavour-packed favourite, prepared fresh and served hot."
          but="Order Now"
        />
        <FirstCards
          img={img2}
          price="$19.50"
          title="Beef with Sausage"
          summary="A seasonal pick with a balanced taste and a satisfying finish."
          but="Order Now"
        />
        <FirstCards
          img={img3}
          price="$19.50"
          title="Beef with Sausage"
          summary="A crowd-pleaser that pairs well with your favourite sides."
          but="Order Now"
        />
      </div>
    </section>
  );
}

export default Offer