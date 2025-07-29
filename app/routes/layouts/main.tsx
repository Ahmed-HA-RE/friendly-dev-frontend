import { Outlet } from 'react-router';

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
