import { Link } from 'react-router';

const Hero = () => {
  return (
    <header className='text-center py-20 px-4 bg-gray-900 text-white transition-colors duration-300'>
      <h2 className='text-4xl font-bold mb-4'>Hey, I'm Ahmed 👋</h2>
      <p className='text-lg max-w-2xl text-gray-300 mx-auto mb-6'>
        Ahmed is a committed full-stack web developer actively progressing on a
        well-structured roadmap toward becoming a professional in the field.
        With a strong dedication to mastering both frontend and backend
        technologies, building a solid foundation in modern web development
        practices.
      </p>
      <div className='flex flex-row justify-center gap-4'>
        <Link
          className='bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition '
          to='/projects'
        >
          View Projects
        </Link>
        <Link
          className='border border-blue-500 text-blue-400 px-6 py-2 rounded hover:text-white hover:bg-blue-600 transition'
          to='/contact'
        >
          Contact Me{' '}
        </Link>
      </div>
    </header>
  );
};

export default Hero;
