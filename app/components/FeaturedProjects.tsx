import type { Projects } from '~/types/projects';
import ProjectCard from './ProjectCard';

type FeaturedProjectsProps = {
  projects: Projects[];
  count: number;
};

function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  if (projects.length === 0) {
    return null;
  }

  return (
    <section className='px-6 mt-8 container mx-auto'>
      <h2 className='text-2xl font-bold mb-6 text-gray-200'>
        🌟 Featured Projects
      </h2>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default FeaturedProjects;
