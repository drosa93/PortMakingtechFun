type PostFilterProps = {
  searchQuery: string;
  onSearchChange: (value: string) => void;
};

const PostFilter = ({ searchQuery, onSearchChange }: PostFilterProps) => {
  return (
    <div className="mb-6">
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search Posts..."
        className="w-full px-4 py-2 rounded-lg text-[#ebe7d0] bg-[#121110] border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#d3a550]"
      />
    </div>
  );
};

export default PostFilter;
