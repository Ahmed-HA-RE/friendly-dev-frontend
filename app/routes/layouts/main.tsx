import { Outlet } from 'react-router';
import type { Route } from '../home/+types';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'The Friendly Dev' },
    { name: 'description', content: 'Portfolio Website' },
  ];
}

const MainLayout = () => {
  return (
    <>
      <section className='px-8 mt-8 container mx-auto'>
        <Outlet />
      </section>
    </>
  );
};

export default MainLayout;
