import React from 'react'
import GalleryImages from './GalleryImages';


const imageData = [
  {
    id: 1,
    image: "/images/menu_1.jpg",
  },
  {
    id: 2,
    image: "/images/menu_2.jpg",
  },
  {
    id: 3,
    image: "/images/menu_3.jpg",
  },
  {
    id: 4,
    image: "/images/menu_2.jpg",
    
  },
  {
    id: 5,
    image: "/images/menu_3.jpg",
  },
  {
    id: 6,
    image: "/images/menu_1.jpg",
  },

];



const Gallery = () => {
      const filteredImages = imageData.filter((images) =>
        images
      );
  return (
    <section id="gallery" className="mt-10">
      <h2 className="text-left text-3xl sm:text-4xl font-bold text-black mt-2 mb-4">
        Gallery
      </h2>
      <p className="text-black/60 max-w-2xl mb-8">
        A quick look at what we’ve been working on.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
        {filteredImages.map((images) => (
          <GalleryImages key={images.id} imgUrl={images.image} />
        ))}
      </div>
    </section>
  );
}

export default Gallery