import ReactMarkdown from 'react-markdown';
import type { Route } from './+types/details';
import type { BlogPosts } from '~/types/blogposts';
import type { StrapiResponse, StrapiBlogs } from '~/types/strapi';
import axios from 'axios';
import { Link } from 'react-router';
import { LuArrowBigLeft } from 'react-icons/lu';

const API_URL = import.meta.env.VITE_API_URL;

type LoaderReturn = {
  blog: BlogPosts;
};

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'The Friendly Dev | Blog' },
    { name: 'description', content: 'Portfolio Website' },
  ];
}

export async function loader({
  request,
  params,
}: Route.LoaderArgs): Promise<LoaderReturn> {
  const slug = params.slug;
  const { data } = await axios.get<StrapiResponse<StrapiBlogs>>(
    `${API_URL}/blogs?filters[slug][$eq]=${slug}&populate=image`
  );

  const item = data.data[0];

  const blog = {
    id: item.id,
    title: item.title,
    slug: item.slug,
    body: item.body,
    excerpt: item.excerpt,
    date: item.date,
    image: item.image?.url
      ? `${import.meta.env.VITE_STRAPI_URL}${item.image.url}`
      : '/images/no-image.png',
  };

  return { blog };
}

type BlogPostDetailsPageProps = {
  loaderData: {
    blog: BlogPosts;
  };
};

function BlogPostDetailsPage({ loaderData }: BlogPostDetailsPageProps) {
  const { blog } = loaderData;

  return (
    <section className='px-4 py-8'>
      <div className='max-w-3xl mx-auto px-6 py-12 bg-gray-900'>
        <h1 className='text-3xl text-blue-400 font-bold mb-2'>{blog.title}</h1>
        <p className='text-gray-400 text-sm mb-6'>
          {new Date(blog.date).toLocaleDateString()}
        </p>

        <img
          className='w-full rounded h-64 mb-6 object-cover'
          src={blog.image}
          alt={blog.title}
        />

        <div className='mb-10 prose prose-invert'>
          <ReactMarkdown>{blog.body}</ReactMarkdown>
        </div>

        <Link
          to='/blogs'
          className='py-3 px-6 bg-blue-600 hover:bg-blue-700 transition duration-200 cursor-pointer rounded-lg'
        >
          <LuArrowBigLeft className='inline-block text-xl mb-0.5' /> Back To
          Blogs
        </Link>
      </div>
    </section>
  );
}

export default BlogPostDetailsPage;
