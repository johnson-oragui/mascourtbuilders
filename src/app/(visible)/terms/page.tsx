import Terms from '@/features/Terms/Terms';
import { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Terms | Mascourt Builders LTD',
	description: 'Terms and COnditions.',
};

export default function TermsPage() {
	return <Terms />;
}
