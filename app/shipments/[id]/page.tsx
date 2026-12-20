import type { Metadata } from 'next';
import OpenInApp from '@/components/OpenInApp';

export default async function ShipmentLink({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <OpenInApp kind="shipment" id={id} />;
}

export const metadata: Metadata = {
  title: 'Open in Hatly',
  description: 'View this shipment in the Hatly app.',
  robots: { index: false, follow: false },
};
