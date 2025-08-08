import type { Route } from './+types/details';
import type { Projects } from '~/types/projects';
import axios from 'axios';

export async function loader({
  request,
  params,
}: Route.LoaderArgs): Promise<Projects> {
  const id = params.id;
  const data = await axios.get<Projects>(
    `http://localhost:8000/projects/${id}`
  );

  const project: Projects = data.data;

  console.log(project);
  return project;
}

function ProjectDetailsPage({ loaderData }: Route.ComponentProps) {
  const project = loaderData;

  return <>Hi</>;
}

export default ProjectDetailsPage;
