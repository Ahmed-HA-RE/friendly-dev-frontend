import type { Route } from './+types/details';
import type { Projects } from '~/types/projects';
import { IoIosArrowDropleftCircle } from 'react-icons/io';
import { IoIosArrowDroprightCircle } from 'react-icons/io';
import type { StrapiProjects, StrapiResponse } from '~/types/strapi';

import { Link } from 'react-router';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

type LoaderReturn = {
  project: Projects;
};

export async function loader({
  request,
  params,
}: Route.LoaderArgs): Promise<LoaderReturn> {
  const id = params.id;
  const { data: projectData } = await axios.get<StrapiResponse<StrapiProjects>>(
    `${API_URL}/projects?filters[documentId][$eq]=${id}&populate=*`
  );

  const item = projectData.data[0];

  const project = {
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

  return { project };
}

function ProjectDetailsPage({ loaderData }: Route.ComponentProps) {
  const { project } = loaderData;

  return (
    <section className='container px-8 py-8'>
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
            {new Date(project.date).toLocaleDateString()} &#8729;{' '}
            {project.category}
          </p>
          <p className='text-gray-200 mb-6'>{project.description}</p>
          <a
            href={project.url}
            className='inline-block text-white bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded transition'
            target='_blank'
          >
            View Live Site{' '}
            <IoIosArrowDroprightCircle className='inline-block ml-1 mb-1 text-xl' />
          </a>
        </div>
      </div>
    </section>
  );
}

export default ProjectDetailsPage;
