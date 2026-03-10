import React from "react";

const ProjectTag = ({ name, onClick, isSelected }) => {
  const buttonStyles = isSelected
    ? "text-white bg-red-600 border-red-600"
    : "text-white/80 bg-white/5 border-white/15 hover:border-white/30 hover:text-white";
  return (
    <button
      className={`${buttonStyles} w-full sm:w-auto rounded-full xl:text-sm xl:px-5 xl:py-2 border px-4 sm:px-6 py-2.5 text-sm tracking-wider cursor-pointer transition-colors`}
      onClick={() => onClick(name)}
    >
      {name}
    </button>
  );
};

export default ProjectTag;
