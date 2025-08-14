import type { Route } from './+types';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'The Friendly Dev | About' },
    { name: 'description', content: 'Portfolio Website' },
  ];
}

const AboutPage = () => {
  return (
    <section className='container mx-auto px-6 py-8'>
      <div className='bg-gray-900 py-16 px-6'>
        <div className='flex flex-col md:flex-row items-center md:items-start justify-center md:justify-start space-y-10 md:space-y-0 md:space-x-10'>
          {/* Image */}
          <img
            className='w-40 object-cover rounded-full  h-40 border-4 border-blue-500 '
            src={'./public/images/default_avatar.webp'}
            alt='profile-pic'
          />

          {/* about info */}
          <div className='text-start flex-1'>
            <h2 className='text-white font-bold text-3xl mb-3'>
              Hey, I'm Ahmed 👋{' '}
            </h2>
            <p className='text-gray-300 max-w-4xl w-full text-lg'>
              {' '}
              I'm a committed full-stack web developer actively progressing on a
              well-structured roadmap toward becoming a professional in the
              field. With a strong dedication to mastering both frontend and
              backend technologies, building a solid foundation in modern web
              development practices.
            </p>
          </div>
        </div>
        {/* Mission */}
        <div className='mt-14'>
          <h2 className='text-white font-bold text-2xl mb-4'>My Mission</h2>
          <p className='text-gray-300 max-w-5xl w-full'>
            I’m dedicated to mastering full-stack web development with a strong
            focus on creating exceptional UI and UX. My goal is to achieve true
            proficiency by building real-world projects and continuously
            refining my craft, turning challenges into expertise and delivering
            polished, user-friendly experiences.
          </p>
        </div>
        {/* tech */}
        <div className='mt-12'>
          <h2 className='text-white font-semibold text-2xl mb-4'>
            🚀 Tech I Use
          </h2>
          <ul className='flex flex-wrap gap-4 items-center'>
            {[
              'React',
              'Next.js',
              'Node.js',
              'Tailwind CSS',
              'PostgreSQL',
              'MongoDB',
            ].map((tech) => (
              <li
                className='bg-gray-700 text-gray-300 rounded-md px-3 py-1 text-sm'
                key={tech}
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
