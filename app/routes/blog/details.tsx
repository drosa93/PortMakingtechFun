import ReactMarkdown from "react-markdown";
import type { Route } from "./+types/details";
import type { PostMeta, StrapiResponse, StrapiPost } from "~/types";
import { Link } from "react-router";

export async function loader({ request, params }: Route.LoaderArgs) {
  const { slug } = params;

  const res = await fetch(`${import.meta.env.VITE_API_URL}/posts?filters[slug][$eq]=${slug}&populate=image`)
  if (!res.ok) throw new Error("Failed to fetch data");

  const json:StrapiResponse<StrapiPost> = await res.json();

  if (!json.data.length) throw new Response("Not Found", { status: 404 });

  const item = json.data[0];

  const post = {
    id: item.id,
    slug: item.slug,
    excerpt: item.excerpt,
    title: item.title,
    date: item.date,
    body: item.body,
     image: item.image?.url ? `${item.image.url}` : '/images/no-image.png',
  }

  return { post };
}

type BlogPostDetailsPageProps = {
  loaderData: {
    post: PostMeta;
  };
};

const BlogPostDetailsPage = ({ loaderData }: BlogPostDetailsPageProps) => {
  const { post } = loaderData;

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 bg-black">
      <h1 className="text-3xl font-bold text-[#d3a550] mb-2">
        {post.title}
      </h1>
      <p className="text-sm text-[#a59f8e] mb-6">
        {new Date(post.date).toDateString()}
      </p>

      <img src={post.image} alt={post.title}/>

      <div className=" prose prose-invert max-w-none text-[#ebe7d0] mb-12">
        <ReactMarkdown>{post.body}</ReactMarkdown>
      </div>
      <Link
        to="/blog"
        className=" px-3 py-1 inline-block rounded-lg  text-[#121110] shadow-lg scale-105 bg-[#ebe7d0] hover:bg-[#d3a550] hover:text-white hover:scale-105"
      >
        <span>&#8656;</span> Back To Post
      </Link>
    </div>
  );
};

export default BlogPostDetailsPage;
