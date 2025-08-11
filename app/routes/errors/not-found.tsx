import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <div className='flex flex-col justify-center items-center min-h-[80vh]'>
      <h1 className='text-6xl text-blue-400 font-bold mb-2'>404</h1>
      <p className='text-white capitalize mb-2  text-2xl font-semibold '>
        page not found
      </p>
      <p className='text-gray-400 mb-6'>
        Sorry, the page you are looking for does not exist
      </p>
      <Link
        className='text-white bg-blue-600 rounded px-6 py-2 hover:bg-blue-700 transition duration-200'
        to='/'
      >
        Go Home
      </Link>
    </div>
  );
}

export default NotFoundPage;
