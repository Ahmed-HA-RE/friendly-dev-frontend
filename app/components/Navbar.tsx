import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLaptopCode } from '@fortawesome/free-solid-svg-icons';
import { NavLink } from 'react-router';

const Navbar = () => {
  const base = 'hover:text-blue-400 transition duration-200 text-gray-300';
  const active = 'text-blue-400';

  return (
    <nav className=' bg-gray-800 border-b border-b-gray-700 sticky shadow'>
      <div className='max-w-6xl mx-auto flex justify-between items-center px-6 py-4'>
        <NavLink to='/' className=' text-blue-300  text-lg'>
          <FontAwesomeIcon className='text-blue-400' icon={faLaptopCode} />
          <span className='ml-2 font-bold'>The Friendly Developer</span>
        </NavLink>

        {/* Dektop nav */}
        <div>
          <ul className='hidden md:flex items-center justify-between space-x-4'>
            <li className='capitalize  text-sm'>
              <NavLink
                to='/'
                className={({ isActive }) => (isActive ? active : base)}
              >
                home
              </NavLink>
            </li>
            <li className='capitalize  text-sm'>
              <NavLink
                to='/projects'
                className={({ isActive }) => (isActive ? active : base)}
              >
                projects
              </NavLink>
            </li>
            <li className='capitalize  text-sm'>
              <NavLink
                to='/blog'
                className={({ isActive }) => (isActive ? active : base)}
              >
                blog
              </NavLink>
            </li>
            <li className='capitalize  text-sm'>
              <NavLink
                to='/about'
                className={({ isActive }) => (isActive ? active : base)}
              >
                about
              </NavLink>
            </li>
            <li className='capitalize  text-sm'>
              <NavLink
                to='/contact'
                className={({ isActive }) => (isActive ? active : base)}
              >
                contact
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
