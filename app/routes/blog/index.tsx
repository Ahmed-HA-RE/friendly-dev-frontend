import type { Route } from './+types';
import type { BlogPosts } from '~/types/blogposts';

import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'The Friendly Dev | Blogs' },
    { name: 'description', content: 'Portfolio Website' },
  ];
}

export async function loader({
  request,
}: Route.LoaderArgs): Promise<BlogPosts[]> {
  const data = await axios.get<BlogPosts[]>(`${API_URL}/posts`);
  return data.data;
}

const BlogPage = ({ loaderData }: Route.ComponentProps) => {
  const posts = loaderData;

  return (
    <section className='p-8'>
      <div className='max-w-3xl mx-auto p-6 bg-gray-900'>
        <h2 className='text-3xl text-white font-bold mb-8'>📝 Blogs</h2>

        {posts.map((post) => (
          <article key={post.slug} className='bg-gray-800 p-6 rounded-lg mb-4'>
            <h3 className='text-2xl font-semibold text-blue-400'>
              {post.title}
            </h3>
            <p className='text-sm text-gray-300'>
              {new Date(post.date).toLocaleDateString()}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default BlogPage;
