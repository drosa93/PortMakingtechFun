import { FaStar } from "react-icons/fa6";
import type { Project } from "~/types";
import ProjectCard from "./ProjectCard";
import { motion, AnimatePresence } from "framer-motion";

type FeaturedProjectsProps = {
  projects: Project[];
  count: number;
};

export default function FeaturedProjects({
  projects,
  count = 4,
}: FeaturedProjectsProps) {
  const featured = projects.filter((p) => p.featured).slice(0, count);

  // Animation variants for each project card
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  // Heading animation: slide from left + scale + fade
  const headingVariants = {
    hidden: { opacity: 0, x: -50, scale: 0.8 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.8, type: "spring" as const, stiffness: 120 },
    },
  };

  return (
    <section>
      {/* Section Heading */}
      <motion.h2
        className="flex items-center gap-2 text-2xl font-bold mb-6 text-[#ebe7d0]"
        initial="hidden"
        animate="visible"
        variants={headingVariants}
      >
        <FaStar className="text-[#d3a550]" /> Featured Projects
      </motion.h2>

      {/* Project Grid with motion */}
      <AnimatePresence>
        <motion.div
          className="grid gap-6 sm:grid-cols-2"
          initial="hidden"
          animate="visible"
          exit="hidden"
          transition={{ staggerChildren: 0.2 }}
        >
          {featured.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
