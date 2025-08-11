import type { Route } from '../home/+types';
export function meta({}: Route.MetaArgs) {
  return [
    { title: 'The Friendly Dev | Contact' },
    { name: 'description', content: 'Portfolio Website' },
  ];
}
const ContactPage = () => {
  return (
    <section className='p-6 mt-7'>
      <div className='max-w-3xl p-6 py-8 mx-auto bg-gray-900'>
        <h2 className='text-3xl font-bold text-white mb-8 text-center'>
          📬 Contact Me
        </h2>

        <form className='space-y-6'>
          <div>
            <label className='text-gray-300 inline-block mb-1' htmlFor='name'>
              Full Name
            </label>
            <input
              type='text'
              name='name'
              id='name'
              className='w-full bg-gray-800 rounded-lg border border-gray-700 px-4 py-2'
            />
          </div>
          <div>
            <label className='text-gray-300 inline-block mb-1' htmlFor='email'>
              Email
            </label>
            <input
              type='email'
              name='email'
              id='email'
              className='w-full bg-gray-800 rounded-lg border border-gray-700 px-4 py-2'
            />
          </div>
          <div>
            <label
              className='text-gray-300 inline-block mb-1'
              htmlFor='subject'
            >
              Subject
            </label>
            <input
              type='text'
              name='subject'
              id='subject'
              className='w-full bg-gray-800 rounded-lg border border-gray-700 px-4 py-2'
            />
          </div>
          <div>
            <label
              className='text-gray-300 inline-block mb-1'
              htmlFor='message'
            >
              Message
            </label>
            <textarea
              name='message'
              id='message'
              className='w-full bg-gray-800 rounded-lg border border-gray-700 px-4 py-2 resize-none'
            ></textarea>
          </div>
          <button
            className='inline-block cursor-pointer w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg  text-center py-2'
            type='submit'
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactPage;
