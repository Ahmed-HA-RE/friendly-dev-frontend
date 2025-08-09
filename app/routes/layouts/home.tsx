import { Outlet } from 'react-router';
import Hero from '~/components/Hero';
import type { Route } from '../home/+types';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'The Friendly Dev | Welcome' },
    { name: 'description', content: 'Portfolio Website' },
  ];
}

const HomeLayout = () => {
  return (
    <>
      <Hero />
      <section className='px-8 mt-8 container mx-auto'>
        <Outlet />
      </section>
    </>
  );
};

export default HomeLayout;
