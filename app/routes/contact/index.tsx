import type { Route } from './+types';
import { useState } from 'react';

// export async function action({ request }: Route.ActionArgs) {
//   const formData = await request.formData();
//   const name = formData.get('name') as string;
//   const email = formData.get('email') as string;
//   const subject = formData.get('subject') as string;
//   const message = formData.get('message') as string;

//   const errors: FormError = {};

//   if (!name) errors.name = 'Name is required';
//   if (!email) {
//     errors.email = 'Email is required';
//   } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//     errors.email = 'Invalid Email Format';
//   }
//   if (!subject) errors.subject = 'Subject is required';
//   if (!message) errors.message = 'Message is required';

//   if (Object.keys(errors).length > 0) {
//     return { errors };
//   }

//   const data = {
//     name: name,
//     email: email,
//     subject: subject,
//     message: message,
//   };
//   return { message: 'Form submitted successfully', data };
// }

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'The Friendly Dev | Contact' },
    { name: 'description', content: 'Portfolio Website' },
  ];
}

const ContactPage = ({ actionData }: Route.ComponentProps) => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [subject, setSubject] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  return (
    <section className='p-6 mt-2'>
      <div className='max-w-3xl p-6 py-8 mx-auto bg-gray-900'>
        <h2 className='text-3xl font-bold text-white mb-8 text-center'>
          📬 Contact Me
        </h2>

        <form
          action='https://formspree.io/f/mqaljgge'
          method='post'
          className='space-y-6'
          onSubmit={(e) => {
            setTimeout(() => {
              setName('');
              setEmail('');
              setSubject('');
              setMessage('');
            }, 1000);
          }}
        >
          <div>
            <label className='text-gray-300 inline-block mb-1' htmlFor='name'>
              Full Name
            </label>
            <input
              type='text'
              name='name'
              id='name'
              value={name}
              onChange={(e) => setName(e.target.value)}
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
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
              value={message}
              onChange={(e) => setMessage(e.target.value)}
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
