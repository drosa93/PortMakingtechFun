import type { Route } from "./+types/details";
import type { Project, StrapiProject, StrapiResponse } from "~/types";
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { Link } from "react-router";

export async function loader({
  request,
  params,
}: Route.LoaderArgs){
  const { id } = params;
  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/projects?filters[documentId][$eq]=${id}&populate=*`
  );

  if (!res.ok) throw new Response("Project not found", { status: 404 });

  const json:StrapiResponse<StrapiProject> = await res.json();

  const item = json.data[0]

  const project: Project = {
     id:item.id,
    documentId: item.documentId,
    title: item.title,
    description: item.description,
    image: item.image?.url ? `${item.image.url}` : '/images/no-image.png',
    url: item.url,
    date: item.date,
    category: item.category,
    featured: item.featured,
  }
  return {project};
}

export default function ProjectDetailsPage({
  loaderData,
}: Route.ComponentProps) {
  const{ project} = loaderData;

  return (
    <div className="bg-[#121110] min-h-screen px-6 py-12 text-[#ebe7d0]">
      <Link
        to="/projects"
        className="flex items-center text-[#d3a550] hover:text-[#f05a5a] mb-6 transition"
      >
        <FaArrowAltCircleLeft className="mr-2" />
        Back To Projects
      </Link>

      <div className="grid gap-8 md:grid-cols-2 items-start">
        <div>
          <img
            src={project.image}
            alt={project.title}
            className="w-full rounded-lg shadow-lg border-2 border-[#d3a550]"
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-[#d3a550] mb-4">
            {project.title}
          </h1>
          <p className="text-[#ebe7d0] text-sm mb-4">
            {new Date(project.date).toLocaleString()} ·{" "}
            <span className="text-[#f05a5a]">{project.category}</span>
          </p>
          <p className="text-[#ebe7d0] mb-6">{project.description}</p>
          <a
            href={project.url}
            target="_blank"
            className="inline-block text-[#121110] bg-[#d3a550] hover:bg-[#f05a5a] px-6 py-2 rounded-lg transition"
          >
            View Live Site →
          </a>
        </div>
      </div>
    </div>
  );
}
