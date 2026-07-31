import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import StyledComponentsRegistry from '../../lib/registry';
import Navbar from '@/features/NavBar/NavBar';
import Footer from '@/features/Footer/Footer';
import { GlobalStyles } from './GlobalStyles';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
	title: 'Mascourt Builders LTD',
	description: 'A Civil Enginnering Company.',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={inter.className}>
				<StyledComponentsRegistry>
					<GlobalStyles />
					<Navbar />
					<div>{children}</div>
					<Footer />
				</StyledComponentsRegistry>
			</body>
		</html>
	);
}
