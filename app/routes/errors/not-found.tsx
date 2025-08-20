import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 min-h-[70vh]">
      <h1 className="text-7xl font-extrabold text-[#d01110] mb-4 animate-pulse">404</h1>
      <h2 className="text-3xl font-bold text-[#d3a550] mb-2">
        Page Not Found
      </h2>
      <p className="text-[#ebe7d0] mb-6">
        Sorry, the page you are looking for does not exist
      </p>
      <Link to="/" className="inline-block bg-[#d3a550] text-black px-6 py-2 rounded-lg font-semibold hover:bg-[#ebe7d0] hover:text-black shadow-lg transition transform hover:scale-105">
        Go Home Roger
      </Link>
    </div>
  );
}
