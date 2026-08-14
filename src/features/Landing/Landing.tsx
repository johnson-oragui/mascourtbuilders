'use client';

import ServicesSection from '@/features/Landing/ServicesSection/ServicesSection';
import HeroSection from './HeroSection/HeroSection';
import { LandingPageStyle } from './LandingStyle';
import { FAQSection } from './FAQSection/FAQSection';
import Portfolio from './Portfolio/Portfolio';

export default function Landing() {
	return (
		<LandingPageStyle>
			<HeroSection />
			<ServicesSection />
			<Portfolio />
			<FAQSection />
		</LandingPageStyle>
	);
}
