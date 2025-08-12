type BlogFilterProps = {
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
};

function BlogFilter({ searchQuery, setSearchQuery }: BlogFilterProps) {
  return (
    <div className='mb-6'>
      <input
        className='w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-0'
        type='text'
        placeholder='Search Blogs...'
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
}

export default BlogFilter;
