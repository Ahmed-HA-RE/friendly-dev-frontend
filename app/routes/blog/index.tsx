import { useState } from 'react';
import type { Route } from './+types';
import type { BlogPosts } from '~/types/blogposts';
import type { StrapiResponse, StrapiBlogs } from '~/types/strapi';
import Pagination from '~/components/Pagination';
import axios from 'axios';
import BlogCard from '~/components/BlogCard';
import BlogFilter from '~/components/BlogFilter';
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
  const { data } = await axios.get<StrapiResponse<StrapiBlogs>>(
    `${API_URL}/blogs?populate=image&sort=date:desc`
  );
  const blogs = data.data.map((blog) => {
    console.log(blog);
    return {
      id: blog.id,
      title: blog.title,
      slug: blog.slug,
      body: blog.body,
      excerpt: blog.excerpt,
      date: blog.date,
      image: blog.image?.url
        ? `${import.meta.env.VITE_STRAPI_URL}${blog.image.url}`
        : '/images/no-image.png',
    };
  });

  return { blogs };
}

const BlogPage = ({ loaderData }: Route.ComponentProps) => {
  const { blogs } = loaderData;

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredBlogs = blogs.filter((blog) => {
    const query =
      blog.title.toLowerCase().includes(searchQuery) ||
      blog.excerpt.toLowerCase().includes(searchQuery);
    return query;
  });

  const blogsPerPage = 2;
  const totalPage = Math.ceil(filteredBlogs.length / blogsPerPage);
  const lastOfIndex = currentPage * blogsPerPage;
  const firstOfIndex = lastOfIndex - blogsPerPage;
  const currentBlogs = filteredBlogs.slice(firstOfIndex, lastOfIndex);

  return (
    <section className='p-8'>
      <div className='max-w-3xl mx-auto p-6 bg-gray-900'>
        <h2 className='text-3xl text-white font-bold mb-8'>📝 Blogs</h2>
        <BlogFilter
          searchQuery={searchQuery}
          setSearchQuery={(query) => {
            setCurrentPage(1);
            setSearchQuery(query);
          }}
        />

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
