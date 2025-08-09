import { useState } from 'react';
import type { Route } from './+types/index';
import axios from 'axios';
import { type Projects } from '~/types/projects';
import ProjectCard from '~/components/ProjectCard';
import Pagination from '~/components/Pagination';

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

  function renderPagination() {}

  return (
    <>
      <h2 className='text-3xl text-white font-bold mb-8'>🚀 Projects</h2>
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
