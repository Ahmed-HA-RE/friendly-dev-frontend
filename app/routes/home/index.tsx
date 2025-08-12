import type { Route } from './+types/index';
import type { Projects } from '~/types/projects';
import type { BlogPosts } from '~/types/blogposts';
import FeaturedProjects from '~/components/FeaturedProjects';
import LatestBlog from '~/components/LatestPost';
import AboutMe from '~/components/AboutMe';
import Hero from '~/components/Hero';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'The Friendly Dev | Welcome' },
    { name: 'description', content: 'Portfolio Website' },
  ];
}

type LoaderReturn = {
  projects: Projects[];
  blogs: BlogPosts[];
};

export async function loader({
  request,
}: Route.LoaderArgs): Promise<LoaderReturn> {
  try {
    const [projectsData, blogsData] = await Promise.all([
      axios.get(`${API_URL}/projects`),
      axios.get(`${API_URL}/blogs`),
    ]);

    const projects = projectsData.data;
    const blogs = blogsData.data;

    return { projects, blogs };
  } catch (error) {
    throw new Response('Failed to load data', { status: 500 });
  }
}

const HomePage = ({ loaderData }: Route.ComponentProps) => {
  const { projects, blogs } = loaderData;

  return (
    <>
      <Hero />
      <FeaturedProjects projects={projects} count={2} />
      <AboutMe />
      <LatestBlog blogs={blogs} limit={3} />
    </>
  );
};
1;

export default HomePage;
