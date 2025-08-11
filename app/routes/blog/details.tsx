import ReactMarkdown from 'react-markdown';
import type { Route } from './+types/details';
import type { BlogPosts } from '~/types/blogposts';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

type LoaderReturn = {
  blog: BlogPosts;
  markdown: string;
};

export async function loader({
  request,
  params,
}: Route.LoaderArgs): Promise<LoaderReturn> {
  const slug = params.slug;
  const data = await axios.get<BlogPosts>(`${API_URL}/blogs?slug=${slug}`);
  const blog = data.data;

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
  console.log(blog, markdown);

  return <div>hi</div>;
}

export default BlogPostDetailsPage;
