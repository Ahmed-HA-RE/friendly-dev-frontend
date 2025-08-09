import type { Route } from './+types/details';
import type { Projects } from '~/types/projects';
import { IoIosArrowDropleftCircle } from 'react-icons/io';

import { Link } from 'react-router';
import axios from 'axios';

export async function loader({
  request,
  params,
}: Route.LoaderArgs): Promise<Projects> {
  const id = params.id;
  const data = await axios.get<Projects>(
    `http://localhost:8000/projects/${id}`
  );

  const project: Projects = data.data;

  console.log(project);
  return project;
}

function ProjectDetailsPage({ loaderData }: Route.ComponentProps) {
  const project = loaderData;

  return (
    <>
      <Link
        to='/projects'
        className='flex items-center text-blue-400 hover:text-blue-500 transition duration-200 mb-6'
      >
        <IoIosArrowDropleftCircle className='text-xl mr-1.5' /> Back To Projects
      </Link>

      <div className='grid md:grid-cols-2 items-start gap-8'>
        <div>
          <img
            className='w-full  rounded-lg shadow-md'
            src={project.image}
            alt={project.title}
          />
        </div>
        {/* project info */}
        <div>
          <h1 className='text-3xl font-bold text-blue-400 mb-4'>
            {project.title}
          </h1>
          <p className='text-gray-300 text-sm mb-4'>
            {new Date(project.date).toLocaleDateString()} + {project.category}
          </p>
        </div>
      </div>
    </>
  );
}

export default ProjectDetailsPage;
