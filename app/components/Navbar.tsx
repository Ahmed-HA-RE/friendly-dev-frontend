import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLaptopCode,
  faBars,
  faTimes,
} from '@fortawesome/free-solid-svg-icons';
import { NavLink } from 'react-router';
import { useState } from 'react';
import { Divide as Hamburger } from 'hamburger-react';

const Navbar = () => {
  const [dropMenu, setDropMenu] = useState(false);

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
                to='/blogs'
                className={({ isActive }) => (isActive ? active : base)}
              >
                blogs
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
          <button
            onClick={() => setDropMenu(!dropMenu)}
            className='text-xl text-blue-400 cursor-pointer flex align-middle md:hidden justify-self-center'
          >
            <Hamburger
              toggle={setDropMenu}
              toggled={dropMenu}
              size={25}
              duration={0.7}
            />
          </button>
        </div>
      </div>
      {/* mobile nav */}
      {dropMenu && (
        <div className='bg-gray-800 p-4  border-t border-t-gray-700 transition-all duration-200 overflow-hidden md:hidden '>
          <ul className='flex flex-row justify-center items-center space-x-4 '>
            <li className='capitalize  text-base'>
              <NavLink
                to='/'
                className={({ isActive }) => (isActive ? active : base)}
                onClick={() => setDropMenu(false)}
              >
                home
              </NavLink>
            </li>
            <li className='capitalize  text-base'>
              <NavLink
                to='/projects'
                className={({ isActive }) => (isActive ? active : base)}
                onClick={() => setDropMenu(false)}
              >
                projects
              </NavLink>
            </li>
            <li className='capitalize  text-base'>
              <NavLink
                to='/blogs'
                className={({ isActive }) => (isActive ? active : base)}
                onClick={() => setDropMenu(false)}
              >
                blogs
              </NavLink>
            </li>
            <li className='capitalize  text-base'>
              <NavLink
                to='/about'
                className={({ isActive }) => (isActive ? active : base)}
                onClick={() => setDropMenu(false)}
              >
                about
              </NavLink>
            </li>
            <li className='capitalize  text-base'>
              <NavLink
                to='/contact'
                className={({ isActive }) => (isActive ? active : base)}
                onClick={() => setDropMenu(false)}
              >
                contact
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
