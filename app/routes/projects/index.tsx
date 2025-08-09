import type { Route } from './+types/index';
import axios from 'axios';
import { type Projects } from '~/types/projects';
import ProjectCard from '~/components/ProjectCard';
import { useState } from 'react';

export async function loader({
  request,
}: Route.LoaderArgs): Promise<Projects[]> {
  const data = await axios.get<Projects[]>('http://localhost:8000/projects');
  return data.data;
}

const ProjectPage = ({ loaderData }: Route.ComponentProps) => {
  const projects = loaderData;
  const [currentPage, setCurrentPage] = useState<number>(1);
  const projectPerPage = 4;
  const totalPages = Math.ceil(projects.length / projectPerPage);
  const lastOfIndex = currentPage * projectPerPage;
  const firstOfIndex = lastOfIndex - projectPerPage;
  const currentProjects = projects.slice(firstOfIndex, lastOfIndex);

  function renderPagination() {
    return (
      <div className='flex flex-row justify-center gap-2 mt-8'>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            className={`px-3 py-1 cursor-pointer rounded ${
              currentPage === i + 1
                ? 'bg-blue-700 text-white'
                : 'bg-gray-700 text-gray-200'
            }`}
            onClick={() => setCurrentPage(i + 1)}
            key={i + 1}
          >
            {i + 1}
          </button>
        ))}
      </div>
    );
  }

  return (
    <>
      <h2 className='text-3xl text-white font-bold mb-8'>🚀 Projects</h2>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 items-center justify-center'>
        {currentProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      {totalPages > 0 && renderPagination()}
    </>
  );
};

export default ProjectPage;
