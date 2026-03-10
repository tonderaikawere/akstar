import React from "react";
import Image from "next/image";

const GalleryImages = ({ imgUrl }) => {
  return (
    <div className="group relative w-full overflow-hidden rounded-2xl bg-[#E6E6E6]">
      <div className="relative aspect-[4/3] w-full">
        <Image
          src={imgUrl}
          alt="Gallery image"
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>
    </div>
  );
};

export default GalleryImages;
