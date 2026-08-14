import Privacy from '@/features/Privacy/Privacy';
import { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Privacy | Mascourt Builders LTD',
	description: 'Privacy Policy.',
};

export default function PrivacyPage() {
	return <Privacy />;
}
