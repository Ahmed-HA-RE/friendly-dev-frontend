import type { Route } from './+types/index';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'The Friendly Dev' },
    { name: 'description', content: 'Portfolio Website' },
  ];
}

export default function Home() {
  return <section>hi</section>;
}
