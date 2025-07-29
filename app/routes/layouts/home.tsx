import { Outlet } from 'react-router';
import Hero from '~/components/Hero';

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
