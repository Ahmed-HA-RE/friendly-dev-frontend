import type { Route } from '../home/+types';
export function meta({}: Route.MetaArgs) {
  return [
    { title: 'The Friendly Dev | Contact' },
    { name: 'description', content: 'Portfolio Website' },
  ];
}
const ContactPage = () => {
  return (
    <section className='container px-8 py-8'>
      <h2 className='text-3xl font-bold text-white mb-8 text-center'>
        📬 Contact Me
      </h2>
    </section>
  );
};

export default ContactPage;
