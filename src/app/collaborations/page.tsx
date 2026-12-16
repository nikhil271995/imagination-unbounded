import type { Metadata } from 'next';
import CollaborationsClient from './CollaborationsClient';

export const metadata: Metadata = {
  title: 'Brand Collaborations & Corporate Gifting',
  description:
    'Partner with Neha for packaging botanical art, artist palette residencies, live brand launch activations, and luxury corporate gifting.'
};

export default function CollaborationsPage() {
  return <CollaborationsClient />;
}
