import type { BlogPosts } from '~/types/blogposts';
import { Link } from 'react-router';

type LatestPostProps = {
  blogs: BlogPosts[];
  limit: number;
};

function LatestBlog({ blogs, limit = 3 }: LatestPostProps) {
  const sorted = [...blogs].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const latest = sorted.slice(0, limit);

  return (
    <section className='container mx-auto px-6 py-12'>
      <h2 className='text-2xl font-bold mb-6 text-white'>🆕 Latest Blogs</h2>
      <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6 '>
        {latest.map((blog) => (
          <Link
            to={`/blog/${blog.slug}`}
            key={blog.slug}
            className='block p-4 border border-gray-700 rounded-lg bg-gray-800 hover:shadow-md transition hover:scale-105 duration-200'
          >
            <h3 className='text-lg font-semibold text-blue-400 mb-1'>
              {blog.title}
            </h3>
            <p className='text-gray-300 text-sm mb-4'>{blog.excerpt}</p>
            <span className='block text-xs text-gray-400'>
              {new Date(blog.date).toDateString()}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default LatestBlog;
