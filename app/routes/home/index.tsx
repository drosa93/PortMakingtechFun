import FeaturedProjects from "~/components/FeaturedProjects";
import type { Route } from "./+types/index";
import type { Project, StrapiPost, StrapiProject, StrapiResponse } from "~/types";
import AboutPreview from "~/components/AboutPreview";
import type { PostMeta } from "~/types";
import LatestPosts from "~/components/LatestPosts"

export function meta({}: Route.MetaArgs) {
  return [
    { title: "The Friendly-dev" },
    { name: "description", content: "Custom Website Development" },
  ];
}

export async function loader({request}: Route.LoaderArgs): Promise<{projects:Project[]; posts: PostMeta[]}> {
  const url = new URL(request.url);
  const [projectRes, postRes] = await Promise.all([
    fetch(`${import.meta.env.VITE_API_URL}/projects?filters[featured][$eq]=true&populate=*`),
     fetch(`${import.meta.env.VITE_API_URL}/posts?sort[0]=date:desc&populate=*`)
  ]);

  if(!projectRes.ok || !postRes.ok){
    throw new Error('Failed to get projects or posts')
  }

  const projectJson:StrapiResponse<StrapiProject> = await projectRes.json()
  const postJson: StrapiResponse<StrapiPost> = await postRes.json();

  const projects = projectJson.data.map((item) => ({
     id:item.id,
    documentId: item.documentId,
    title: item.title,
    description: item.description,
    image: item.image?.url ? `${item.image.url}` : '/images/no-image.png',
    url: item.url,
    date: item.date,
    category: item.category,
    featured: item.featured,
  }))

  const posts = postJson.data.map((item) => ({
     id:item.id,
    title: item.title,
    slug: item.slug,
    excerpt: item.excerpt,
    date: item.date,
    body: item.body,
    image: item.image?.url ? `${item.image.url}` : '/images/no-image.png',
    
  }))

  return {projects, posts};
};

export default function HomePage({loaderData}: Route.ComponentProps) {

  const {projects, posts} = loaderData
  
  return (
    <section>  
      <FeaturedProjects projects={projects} count={2} />
      <AboutPreview/>
      <LatestPosts
        posts={posts}
        limit={3}
      />
    </section>
  );
}
