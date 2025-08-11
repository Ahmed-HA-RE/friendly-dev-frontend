import type { Route } from './+types';
import type { BlogPosts } from '~/types/blogposts';
import { Link } from 'react-router';

import axios from 'axios';
import PostCard from '~/components/PostCard';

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
  const data = await axios.get<BlogPosts[]>(`${API_URL}/blogs`);
  return data.data;
}

const BlogPage = ({ loaderData }: Route.ComponentProps) => {
  const posts = loaderData;

  return (
    <section className='p-8'>
      <div className='max-w-3xl mx-auto p-6 bg-gray-900'>
        <h2 className='text-3xl text-white font-bold mb-8'>📝 Blogs</h2>

        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
};

export default BlogPage;
