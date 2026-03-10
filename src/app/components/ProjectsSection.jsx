"use client";
import React, { useState, useRef } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import { motion, useInView } from "framer-motion";

const projectsData = [
  {
    id: 1,
    title: "Salted Fried Chicken",
    description:
      "A popular choice, prepared fresh with a bold, satisfying flavour.",
    price: ["$35.50"],
    image: "/images/menu_1.jpg",
    tag: ["BREAKFAST", "LUNCH"],
  },
  {
    id: 2,
    title: "Salted Fried Chicken",
    description:
      "A well-balanced option that works perfectly for a quick meal.",
    price: ["$35.50"],
    image: "/images/menu_2.jpg",
    tag: ["BREAKFAST", "DINNER"],
  },
  {
    id: 3,
    title: "Salted Fried Chicken",
    description:
      "A customer favourite with a classic taste and a hearty portion.",
    price: ["$35.50"],
    image: "/images/menu_3.jpg",
    tag: ["BREAKFAST", "DINNER"],
  },
  {
    id: 4,
    title: "Fried Potato w/ Garlic",
    description:
      "Crispy, comforting, and packed with flavour from start to finish.",
    price: ["$35.50"],
    image: "/images/menu_1.jpg",
    tag: ["BREAKFAST", "LUNCH"],
  },
  {
    id: 5,
    title: "Fried Potato w/ Garlic",
    description:
      "A simple classic, done right—great as a side or on its own.",
    price: ["$35.50"],
    image: "/images/menu_2.jpg",
    tag: ["BREAKFAST", "LUNCH"],
  },
  {
    id: 6,
    title: "Italian Sauce Mushroom",
    description:
      "Rich flavours with a smooth finish—ideal for dinner.",
    price: ["$35.50"],
    image: "/images/menu_3.jpg",
    tag: ["BREAKFAST", "DINNER"],
  },
  {
    id: 7,
    title: "Italian Sauce Mushroom",
    description:
      "A comforting option featuring a savoury sauce and fresh ingredients.",
    price: ["$35.50"],
    image: "/images/menu_1.jpg",
    tag: ["DINNER"],
  },
  {
    id: 8,
    title: "Italian Sauce Mushroom",
    description:
      "A satisfying plate, perfect when you want something warm and filling.",
    price: ["$35.50"],
    image: "/images/menu_2.jpg",
    tag: ["DINNER"],
  },
  {
    id: 9,
    title: "Salted Fried Chicken",
    description:
      "A quick lunch pick with a bold taste and a satisfying crunch.",
    price: ["$35.50"],
    image: "/images/menu_3.jpg",
    tag: ["LUNCH"],
  },
  {
    id: 10,
    title: "Salted Fried Chicken",
    description:
      "A go-to option for lunch—simple, delicious, and filling.",
    price: ["$35.50"],
    image: "/images/menu_1.jpg",
    tag: ["LUNCH"],
  },
];

const ProjectsSection = () => {
  const [tag, setTag] = useState("BREAKFAST");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleTagChange = (newTag) => {
    setTag(newTag);
  };

  const filteredProjects = projectsData.filter((project) =>
    project.tag.includes(tag)
  );

  const cardVariants = {
    initial: { y: 0, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  return (
    <section id="menu">
      <h2 className="text-center text-3xl sm:text-4xl font-bold text-black mt-2 mb-4">
        Delicious Menu
      </h2>
      <p className="text-center text-black/60 max-w-2xl mx-auto">
        Browse the current menu selection by category.
      </p>
      <div className="mt-6 mb-4 flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-2 px-5 py-4 rounded-2xl bg-black">
        <ProjectTag
          onClick={handleTagChange}
          name="BREAKFAST"
          isSelected={tag === "BREAKFAST"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="LUNCH"
          isSelected={tag === "LUNCH"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="DINNER"
          isSelected={tag === "DINNER"}
        />
      </div>
      <ul
        ref={ref}
        className="grid md:grid-cols-2 gap-8 md:gap-10"
      >
        {filteredProjects.map((project, index) => (
          <motion.li
            key={index}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.3, delay: index * 0.4 }}
          >
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              price={project.price}
              imgUrl={project.image}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;
