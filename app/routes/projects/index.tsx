import { useState } from 'react';
import type { Route } from './+types/index';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { type Projects } from '~/types/projects';
import ProjectCard from '~/components/ProjectCard';
import Pagination from '~/components/Pagination';

const API_URL = import.meta.env.VITE_API_URL;

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'The Friendly Dev | Projects' },
    { name: 'description', content: 'Portfolio Website' },
  ];
}

export async function loader({
  request,
}: Route.LoaderArgs): Promise<Projects[]> {
  const data = await axios.get<Projects[]>(`${API_URL}/projects`);
  return data.data;
}

const ProjectPage = ({ loaderData }: Route.ComponentProps) => {
  const projects = loaderData;
  // States hooks
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Get unique categories
  const categories = [
    'All',
    ...new Set(projects.map((project) => project.category)),
  ];

  const filteredCategories =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const projectPerPage = 4;
  const totalPages = Math.ceil(filteredCategories.length / projectPerPage);
  const lastOfIndex = currentPage * projectPerPage;
  const firstOfIndex = lastOfIndex - projectPerPage;
  const currentProjects = filteredCategories.slice(firstOfIndex, lastOfIndex);

  return (
    <section className='container mx-auto px-8 py-8'>
      <h2 className='text-3xl text-white font-bold mb-8'>🚀 Projects</h2>

      {/* categories buttons */}

      {projects.length > 0 && (
        <div className='flex flex-row items-center justify-start space-x-4 mb-8'>
          {categories.map((category) => (
            <button
              className={`px-3 py-1 cursor-pointer rounded text-sm  ${
                selectedCategory === category
                  ? 'bg-blue-700 text-white'
                  : 'bg-gray-700 text-white'
              }`}
              key={category}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      <AnimatePresence mode='wait'>
        <motion.div className='grid grid-cols-1 md:grid-cols-2 gap-6 items-center justify-center'>
          {currentProjects.map((project) => (
            <motion.div key={project.id} layout>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />
    </section>
  );
};

export default ProjectPage;
