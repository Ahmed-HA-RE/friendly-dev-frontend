import { useState } from 'react';
import type { Route } from './+types';
import type { BlogPosts } from '~/types/blogposts';
import Pagination from '~/components/Pagination';
import axios from 'axios';
import BlogCard from '~/components/BlogCard';
import { motion, AnimatePresence } from 'framer-motion';

const API_URL = import.meta.env.VITE_API_URL;

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'The Friendly Dev | Blogs' },
    { name: 'description', content: 'Portfolio Website' },
  ];
}

type loaderReturn = {
  blogs: BlogPosts[];
};

export async function loader({
  request,
}: Route.LoaderArgs): Promise<loaderReturn> {
  const data = await axios.get(`${API_URL}/blogs`);
  const blogs = data.data;
  return { blogs };
}

const BlogPage = ({ loaderData }: Route.ComponentProps) => {
  const { blogs } = loaderData;

  const [currentPage, setCurrentPage] = useState(2);
  const blogsPerPage = 2;
  const totalPage = Math.ceil(blogs.length / blogsPerPage);
  const lastOfIndex = currentPage * blogsPerPage;
  const firstOfIndex = lastOfIndex - blogsPerPage;
  const currentBlogs = blogs.slice(firstOfIndex, lastOfIndex);

  return (
    <section className='p-8'>
      <div className='max-w-3xl mx-auto p-6 bg-gray-900'>
        <h2 className='text-3xl text-white font-bold mb-8'>📝 Blogs</h2>

        <AnimatePresence mode='wait'>
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {currentBlogs.map((blog) => (
              <BlogCard key={blog.slug} blog={blog} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <Pagination
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalPages={totalPage}
      />
    </section>
  );
};

export default BlogPage;
