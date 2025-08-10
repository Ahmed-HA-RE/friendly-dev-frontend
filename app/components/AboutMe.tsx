import { Link } from 'react-router';

function AboutMe() {
  return (
    <section className='px-6 py-6 mt-8'>
      <div className='container mx-auto bg-gray-800 p-6 relative'>
        <div className='flex flex-col md:flex-row items-center justify-start space-y-10 md:space-x-8 md:space-y-0'>
          <img
            className='w-32 h-32 object-cover rounded-full border-4 border-blue-500'
            src={'./public/images/default_avatar.webp'}
            alt='profile-pic'
          />
          <div>
            <h2 className='text-white font-bold text-2xl  mb-2'>
              About Me 👋{' '}
            </h2>
            <p className='text-white text-left  w-full max-w-4xl text-base'>
              {' '}
              I'm a committed full-stack web developer actively progressing on a
              well-structured roadmap toward becoming a professional in the
              field. With a strong dedication to mastering both frontend and
              backend technologies, building a solid foundation in modern web
              development practices.
            </p>
            <Link
              className='capitalize absolute right-4 top-4 text-xs md:text-sm text-blue-500 hover:text-blue-600 hover:underline transition duration-200'
              to='/about'
            >
              learn more about me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
