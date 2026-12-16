import type { Metadata } from 'next';
import WorksClient from './WorksClient';

export const metadata: Metadata = {
  title: 'Works & Flagship Editions',
  description:
    'Explore flagship wedding suites, heirloom painted glass vessels, collector gouache originals, keepsake phone cases, and bridal henna artistry.'
};

export default function WorksPage() {
  return <WorksClient />;
}
