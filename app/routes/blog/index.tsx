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
  console.log(data.data);
  return data.data;
}

const BlogPage = ({ loaderData }: Route.ComponentProps) => {
  const posts = loaderData;

  return (
    <section className='container px-8 py-8'>
      <h2 className='text-3xl text-white font-bold mb-8'>📝 Blogs</h2>
    </section>
  );
};

export default BlogPage;
