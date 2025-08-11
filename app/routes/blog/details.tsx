import ReactMarkdown from 'react-markdown';
import type { Route } from './+types/details';
import type { BlogPosts } from '~/types/blogposts';
import axios from 'axios';
import { Link } from 'react-router';
import { FaLongArrowAltLeft } from 'react-icons/fa';
import { LuArrowBigLeft } from 'react-icons/lu';

const API_URL = import.meta.env.VITE_API_URL;

export async function loader({ request, params }: Route.LoaderArgs) {
  const slug = params.slug;
  const data = await axios.get(`${API_URL}/blogs?slug=${slug}`);
  const blog = data.data[0];

  const markdown = await import(`../../posts/${slug}.md?raw`);

  return { blog, markdown: markdown.default };
}

type BlogPostDetailsPageProps = {
  loaderData: {
    blog: BlogPosts;
    markdown: string;
  };
};

function BlogPostDetailsPage({ loaderData }: BlogPostDetailsPageProps) {
  const { blog, markdown } = loaderData;

  return (
    <section className='px-4 py-8'>
      <div className='max-w-3xl mx-auto px-6 py-12 bg-gray-900'>
        <h1 className='text-3xl text-blue-400 font-bold mb-2'>{blog.title}</h1>
        <p className='text-gray-400 text-sm mb-6'>
          {new Date(blog.date).toLocaleDateString()}
        </p>

        <div className='mb-10 prose prose-invert'>
          <ReactMarkdown>{markdown}</ReactMarkdown>
        </div>

        <Link
          to='/blogs'
          className='py-3 px-6 bg-blue-600 hover:bg-blue-700 transition duration-200 cursor-pointer rounded-lg'
        >
          <LuArrowBigLeft className='inline-block text-xl mb-0.5  ' /> Back To
          Blogs
        </Link>
      </div>
    </section>
  );
}

export default BlogPostDetailsPage;
