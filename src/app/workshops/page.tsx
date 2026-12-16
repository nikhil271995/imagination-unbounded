import type { Metadata } from 'next';
import WorkshopsClient from './WorkshopsClient';

export const metadata: Metadata = {
  title: 'Workshops & Retreats',
  description:
    'Book upcoming one-stroke floral gouache paint dates, weekend intensives, and residential art retreats across Pune, Hyderabad, Udaipur, and Vietnam.'
};

export default function WorkshopsPage() {
  return <WorkshopsClient />;
}
