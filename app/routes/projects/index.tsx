import type { Route } from './+types/index';
import axios from 'axios';

export async function loader({ request }: Route.LoaderArgs): Promise<any> {
  const data = await axios.get<any>('http://localhost:8000/projects');
  console.log(data.data);
  return data.data;
}

const ProjectPage = ({ loaderData }: Route.ComponentProps) => {
  const { data: projects } = loaderData;

  return <h2 className='text-3xl text-white font-bold mb-8'>🚀 Projects</h2>;
};

export default ProjectPage;
