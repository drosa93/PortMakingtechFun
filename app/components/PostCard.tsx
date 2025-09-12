import type { PostMeta } from "~/types";
import { Link } from "react-router";
import { img } from "framer-motion/client";
const PostCard = ({ post }: { post: PostMeta }) => {
  return (
    <article className="bg-[#121110] p-6 rounded-lg shadow-md mb-4 border border-[#d3a550]/20">
      <h3 className="text-2xl font-semibold text-[#d3a550]">{post.title}</h3>
      <p className="text-sm text-[#a59f8e] mb-2">
        {new Date(post.date).toDateString()}
      </p>
      {post.image && (
        <img src={post.image} alt={post.title} className="w-full h-48 object-cover rounded mb-4"/>
      )}
      <p className="text-[#ebe7d0] mb-4">{post.excerpt}</p>
      <Link
        to={`/blog/${post.slug}`}
        className="text-[#d3a550] text-sm hover:underline hover:text-[#f0c96a] transition-colors"
      >
        Read More →
      </Link>
    </article>
  );
};

export default PostCard;
