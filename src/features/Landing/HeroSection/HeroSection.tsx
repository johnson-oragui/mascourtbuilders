'use client';

import Image from 'next/image';
import { FaArrowRight } from 'react-icons/fa';
import { MdEngineering } from 'react-icons/md';
import { HeroSectionStyle } from './HeroSectionStyle';
import { APP_LOGO } from '../../../../public/path/asset-paths';
import { useRouter } from 'next/navigation';

const HeroSection = () => {
	const router = useRouter();

	return (
		<HeroSectionStyle>
			<div className="overlay" />

			<div className="blueprint" />

			<div className="content_container">
				<div className="left_section">
					<span className="company_tag">
						<MdEngineering />
						Trusted Civil Engineering Experts
					</span>

					<h1>
						Building <span>Strong Foundations</span> For Tomorrow
					</h1>

					<p>
						Mascourt Builders Limited delivers innovative civil engineering,
						structural construction, road infrastructure, commercial projects,
						residential developments, and project management with excellence,
						safety, and integrity.
					</p>

					<div className="buttons">
						<button
							className="primary_btn"
							onClick={() => router.push('/contact')}
						>
							Get Started
							<FaArrowRight />
						</button>

						<button
							className="secondary_btn"
							onClick={() => router.push('/#projects')}
						>
							View Projects
						</button>
					</div>

					<div className="stats">
						<div className="stat">
							<h2>120+</h2>
							<span>Projects</span>
						</div>

						<div className="stat">
							<h2>10+</h2>
							<span>Years Experience</span>
						</div>

						<div className="stat">
							<h2>98%</h2>
							<span>Client Satisfaction</span>
						</div>
					</div>
				</div>

				<div className="right_section">
					<div className="image_wrapper">
						<Image
							src={APP_LOGO}
							alt="Mascourt Builders Limited"
							width={120}
							height={40}
							style={{ objectFit: 'contain' }}
						/>

						<div className="experience_badge">
							<h3>10+</h3>
							<span>Years of Excellence</span>
						</div>

						<div className="circle_one" />
						<div className="circle_two" />
					</div>
				</div>
			</div>
		</HeroSectionStyle>
	);
};

export default HeroSection;
