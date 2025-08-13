import { Link } from 'react-router';
import type { Projects } from '~/types/projects';

type ProjectCardProps = {
  project: Projects;
};

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      className='hover:scale-105 transition-transform duration-300'
      to={`/project/${project.documentId}`}
    >
      <div
        key={project.id}
        className='bg-gray-800 border overflow-hidden border-gray-700 rounded-lg shadow-md duration-200 hover:shadow-md'
      >
        <img
          className='w-full h-40 object-cover'
          src={project.image}
          alt={project.title}
        />
        {/* project info */}
        <div className='p-4'>
          <h3 className='text-3xl font-semibold text-blue-400 mb-1'>
            {project.title}
          </h3>
          <p className='text-sm text-gray-300 mb-2'>{project.description}</p>
          <div className='text-sm text-gray-400 flex flex-row justify-between items-center'>
            <span>{project.category}</span>
            <span>{new Date(project.date).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProjectCard;
