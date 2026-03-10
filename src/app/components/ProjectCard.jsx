import React from "react";



const ProjectCard = ({ imgUrl, title, description, price }) => {
  return (
    <div className="grid mt-8 lg:flex lg:items-center">
      <div
        className="h-28 w-28 lg:h-[9rem] lg:w-[9rem] m-auto lg:m-0 relative rounded-2xl shadow-md shadow-black/10 ring-1 ring-black/5"
        style={{
          background: `url(${imgUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center center",
        }}
      ></div>
      <div className="text-black lg:flex-1 mt-4 lg:mt-0 text-center lg:text-left px-2 lg:px-6">
        <h5 className="text-lg sm:text-xl font-bold lg:mt-0 mb-2">{title}</h5>
        <p className="text-black/60 mb-2 text-sm leading-relaxed">{description}</p>
        <span className="text-red-600 font-semibold tracking-wide">{price}</span>
      </div>
    </div>
  );
};

export default ProjectCard;
