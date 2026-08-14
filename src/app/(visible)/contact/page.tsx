import ContactUs from '@/features/ContactUs/ContactUs';
import { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Contact Us | Mascourt Builders LTD',
	description: 'Contact Us.',
};

export default function ContactUsPage() {
	return <ContactUs />;
}
