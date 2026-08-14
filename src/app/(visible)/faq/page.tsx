import FAQ from '@/features/FAQ/FAQ';
import { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'FAQ | Mascourt Builders LTD',
	description: 'FAQ.',
};

export default function FAQPage() {
	return <FAQ />;
}
