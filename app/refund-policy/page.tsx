import type { Metadata } from 'next';
import RefundPolicy from '@/components/RefundPolicy'
import React from 'react'

function page() {
  return <RefundPolicy />
}

export default page

export const metadata: Metadata = {
  title: 'Refund policy',
  description: 'When Hatly shoppers can get a full or partial refund.',
};
