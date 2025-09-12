import type { Project } from "~/types";
import { Link } from "react-router";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      className="block transform transition duration-300 hover:scale-[1.03]"
      to={`/projects/${project.documentId}`}
    >
      <div className="bg-[#121110] border border-[#d3a550] rounded-lg overflow-hidden shadow-md transition hover:shadow-xl">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-40 object-cover"
        />
        <div className="p-5">
          <h3 className="text-xl font-semibold text-[#ebe7d0] mb-2">
            {project.title}
          </h3>
          <p className="text-sm text-[#d3a550] mb-3">{project.description}</p>
          <div className="flex justify-between items-center text-sm">
            <span className="font-medium text-[#d01110]">{project.category}</span>
            <span className="text-[#ebe7d0]">{new Date(project.date).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
