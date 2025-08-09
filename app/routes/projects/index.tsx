import { useState } from 'react';
import type { Route } from './+types/index';
import axios from 'axios';
import { type Projects } from '~/types/projects';
import ProjectCard from '~/components/ProjectCard';
import Pagination from '~/components/Pagination';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'The Friendly Dev | Projects' },
    { name: 'description', content: 'Portfolio Website' },
  ];
}

export async function loader({
  request,
}: Route.LoaderArgs): Promise<Projects[]> {
  const data = await axios.get<Projects[]>('http://localhost:8000/projects');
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
    <>
      <h2 className='text-3xl text-white font-bold mb-8'>🚀 Projects</h2>

      {/* categories buttons */}

      {projects.length > 0 && (
        <div className='flex flex-row items-center justify-start space-x-4 mb-8'>
          {categories.map((category) => (
            <button
              className={`px-3 py-1 cursor-pointer rounded text-sm  ${
                selectedCategory === category
                  ? 'bg-blue-700 text-gray-300'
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

      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 items-center justify-center'>
        {currentProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />
    </>
  );
};

export default ProjectPage;
