import type { PaginationProps } from '~/types/pagination';

function Pagination({
  currentPage,
  totalPages,
  setCurrentPage,
}: PaginationProps) {
  if (totalPages <= 1) return;

  return (
    <div className='flex flex-row justify-center gap-2 mt-8'>
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          className={`px-3 py-1 cursor-pointer rounded ${
            currentPage === i + 1
              ? 'bg-blue-700 text-white'
              : 'bg-gray-700 text-gray-200'
          }`}
          onClick={() => setCurrentPage(i + 1)}
          key={i + 1}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}

export default Pagination;
