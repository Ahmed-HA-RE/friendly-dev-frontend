import type { Route } from './+types/index';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'The Friendly Dev | Welcome' },
    { name: 'description', content: 'Portfolio Website' },
  ];
}

export default function Home() {
  return <>home</>;
}
