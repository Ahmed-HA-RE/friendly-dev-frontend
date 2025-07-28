import type { Route } from './+types/home';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'The Friendly Dev' },
    { name: 'description', content: 'Portfolio Website' },
  ];
}

export default function Home() {
  return <span>hi</span>;
}
