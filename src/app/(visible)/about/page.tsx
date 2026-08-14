import AboutUs from '@/features/AboutUs/AboutUs';
import { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'About Us | Mascourt Builders LTD',
	description: 'About Us.',
};

export default function AboutUsPage() {
	return <AboutUs />;
}
