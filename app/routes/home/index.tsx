import type { Route } from './+types/index';
import type { Projects } from '~/types/projects';
import FeaturedProjects from '~/components/FeaturedProjects';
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

export async function loader({
  request,
}: Route.LoaderArgs): Promise<Projects[]> {
  const data = await axios.get<Projects[]>(`${API_URL}/projects`);
  return data.data;
}

const HomePage = ({ loaderData }: Route.ComponentProps) => {
  const projects = loaderData;

  return (
    <>
      <Hero />
      <FeaturedProjects projects={projects} count={2} />
      <AboutMe />
    </>
  );
};
1;

export default HomePage;
