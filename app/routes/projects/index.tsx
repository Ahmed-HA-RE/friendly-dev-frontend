import { useState } from 'react';
import type { Route } from './+types/index';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import type { Projects } from '~/types/projects';
import type { StrapiResponse, StrapiProjects } from '~/types/strapi';
import ProjectCard from '~/components/ProjectCard';
import Pagination from '~/components/Pagination';

const API_URL = import.meta.env.VITE_API_URL;

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'The Friendly Dev | Projects' },
    { name: 'description', content: 'Portfolio Website' },
  ];
}

type LoaderReturn = {
  projects: Projects[];
};

export async function loader({
  request,
}: Route.LoaderArgs): Promise<LoaderReturn> {
  const res = await axios.get<StrapiResponse<StrapiProjects>>(
    `${API_URL}/projects?populate=*`
  );
  const projects = res.data.data.map((item) => {
    return {
      id: item.id,
      title: item.title,
      description: item.description,
      documentId: item.documentId,
      image: item.image?.url
        ? `${import.meta.env.VITE_STRAPI_URL}${item.image.url}`
        : '/images/no-image.png',
      url: item.url,
      date: item.date,
      category: item.category,
      featured: item.featured,
    };
  });

  return { projects };
}

const ProjectPage = ({ loaderData }: Route.ComponentProps) => {
  const { projects } = loaderData;

  console.log(projects);
  // State hooks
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
        <motion.div
          key={currentPage + selectedCategory}
          initial={{ x: 1800, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -1800, opacity: 0 }}
          transition={{ duration: 0.7, ease: 'anticipate' }}
          className='grid grid-cols-1 md:grid-cols-2 gap-6 items-center justify-center'
        >
          {currentProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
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
