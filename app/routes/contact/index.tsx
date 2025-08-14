import type { Route } from './+types';
import type { FormError } from '~/types/formerror';
import { Form } from 'react-router';

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const subject = formData.get('subject') as string;
  const message = formData.get('message') as string;

  const errors: FormError = {};

  if (!name) errors.name = 'Name is required';
  if (!email) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Invalid Email Format';
  }
  if (!subject) errors.subject = 'Subject is required';
  if (!message) errors.message = 'Message is required';

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  const data = {
    name: name,
    email: email,
    subject: subject,
    message: message,
  };
  return { message: 'Form submitted successfully', data };
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'The Friendly Dev | Contact' },
    { name: 'description', content: 'Portfolio Website' },
  ];
}

const ContactPage = ({ actionData }: Route.ComponentProps) => {
  const errors = actionData?.errors;

  return (
    <section className='p-6 mt-2'>
      <div className='max-w-3xl p-6 py-8 mx-auto bg-gray-900'>
        <h2 className='text-3xl font-bold text-white mb-8 text-center'>
          📬 Contact Me
        </h2>

        {actionData?.message && (
          <div className='my-8 text-center text-white bg-green-600 w-full rounded-lg py-3'>
            <p>{actionData.message}</p>
          </div>
        )}

        <Form method='post' className='space-y-6'>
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
            {errors?.name && (
              <p className='text-sm mt-1 text-red-600'>{errors.name}</p>
            )}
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
            {errors?.email && (
              <p className='text-sm mt-1 text-red-600'>{errors.email}</p>
            )}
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
            {errors?.subject && (
              <p className='text-sm mt-1 text-red-600'>{errors.subject}</p>
            )}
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
            {errors?.message && (
              <p className='text-sm mt-1 text-red-600'>{errors.message}</p>
            )}
          </div>
          <button
            className='inline-block cursor-pointer w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg  text-center py-2'
            type='submit'
          >
            Send Message
          </button>
        </Form>
      </div>
    </section>
  );
};

export default ContactPage;
