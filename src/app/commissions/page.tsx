import type { Metadata } from 'next';
import CommissionsClient from './CommissionsClient';

export const metadata: Metadata = {
  title: 'Bespoke Commissions',
  description:
    'Commission bespoke Kohbar wedding stationery, hand-painted glass vessels, collector botanical originals, resin keepsake cases, and bridal henna.'
};

export default function CommissionsPage() {
  return <CommissionsClient />;
}
