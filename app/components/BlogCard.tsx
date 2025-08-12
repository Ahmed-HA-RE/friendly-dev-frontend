import { Link } from 'react-router';
import type { BlogPosts } from '~/types/blogposts';
import { FaLongArrowAltRight } from 'react-icons/fa';

type BlogCardProps = {
  blog: BlogPosts;
};

function BlogCard({ blog }: BlogCardProps) {
  return (
    <article key={blog.slug} className='bg-gray-800 p-6 rounded-lg mb-4'>
      <h3 className='text-2xl font-semibold text-blue-400'>{blog.title}</h3>
      <p className='text-sm text-gray-400 my-2'>
        {new Date(blog.date).toLocaleDateString()}
      </p>
      <p className='text-gray-200 mb-4'>{blog.excerpt}</p>
      <Link
        className='text-blue-300 hover:text-blue-400 hover:underline transition duration-200 text-sm'
        to={`/blog/${blog.slug}`}
      >
        Read More <FaLongArrowAltRight className='inline-block' />
      </Link>
    </article>
  );
}

export default BlogCard;
