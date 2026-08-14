'use client';

import { AboutUsStyle } from './AboutUsStyle';

const AboutUs = () => {
	return (
		<AboutUsStyle>
			<header className="hero-section">
				<div className="hero-content">
					<h1 className="hero-title">Mascourt Builders Limited</h1>
					<p className="hero-subtitle">
						Bridging Design, Planning & Execution for Sustainable Infrastructure
					</p>
				</div>
			</header>

			<div className="container">
				<section className="about-intro">
					<h2 className="section-title">Who We Are</h2>
					<p className="intro-text">
						<strong>Mascourt Builders Limited</strong> is a dynamic and
						forward-thinking construction and consultancy firm committed to
						delivering high-quality, innovative, and sustainable solutions
						across the built environment. Established with a vision to bridge
						the gap between design, planning, and execution, we integrate
						technical expertise with practical experience to meet the evolving
						needs of modern infrastructure and development projects.
					</p>
					<p className="intro-text">
						With a strong foundation in civil engineering consultancy, urban and
						transportation planning, surveying, and project management, Mascourt
						Builders Limited has positioned itself as a reliable partner for
						both public and private sector clients. We pride ourselves on
						professionalism, precision, and adherence to industry
						standards—ensuring every project is executed efficiently, safely,
						and within budget.
					</p>
				</section>

				<section className="services-section">
					<h2 className="section-title">Our Services</h2>
					<div className="services-grid">
						<div className="service-card">
							<h3>Civil Engineering Consultancy</h3>
							<p>
								Expert advisory and design covering planning, structural
								analysis, feasibility studies, and supervision for roads,
								drainage, bridges, and buildings—all compliant with regulatory
								standards.
							</p>
						</div>

						<div className="service-card">
							<h3>Urban & Transportation Planning</h3>
							<p>
								Comprehensive land use optimization, zoning, development
								control, traffic impact assessments, and mobility solutions
								designed to build smarter, safer, and more livable cities.
							</p>
						</div>

						<div className="service-card">
							<h3>Surveying Services</h3>
							<p>
								Accurate land surveying, topographical mapping, geodetic
								surveys, and construction staking utilizing modern equipment to
								deliver essential data for design and execution.
							</p>
						</div>

						<div className="service-card">
							<h3>Project Management</h3>
							<p>
								End-to-end management from inception to completion. We oversee
								scheduling, budgeting, risk management, procurement, and quality
								control with total transparency and accountability.
							</p>
						</div>
					</div>
				</section>

				<section className="why-us-section">
					<h2 className="section-title">Why Choose Us?</h2>
					<div className="why-us-grid">
						<div className="why-us-item">
							<h4>Integrated Expertise Under One Roof</h4>
							<p>
								Combining civil engineering, planning, surveying, and management
								into a single cohesive structure to eliminate inefficiencies and
								delays.
							</p>
						</div>
						<div className="why-us-item">
							<h4>Quality & Precision</h4>
							<p>
								Strict attention to detail and zero compromise on industry
								standards across every phase of your project.
							</p>
						</div>
						<div className="why-us-item">
							<h4>Client-Centered Approach</h4>
							<p>
								We listen closely to your goals, offering tailored solutions and
								clear communication throughout the project lifecycle.
							</p>
						</div>
						<div className="why-us-item">
							<h4>Experienced & Skilled Team</h4>
							<p>
								Driven by qualified professionals equipped with modern technical
								knowledge and hands-on field experience.
							</p>
						</div>
						<div className="why-us-item">
							<h4>Innovative & Sustainable</h4>
							<p>
								Adopting sustainable methods that deliver long-term
								environmental and economic benefits for modern developments.
							</p>
						</div>
						<div className="why-us-item">
							<h4>Reliability & Integrity</h4>
							<p>
								Rooted in trust, transparency, honest advice, and consistent
								delivery on time and within budget.
							</p>
						</div>
					</div>
				</section>

				<footer className="contact-footer">
					<h3>Get In Touch</h3>
					<div className="contact-details">
						<p>
							<strong>Office:</strong> 11, Adana Lane, Yaba, Lagos
						</p>
						<p>
							<strong>Tel:</strong> 08063052229, 08054723209
						</p>
						<p>
							<strong>Email:</strong> mascourtbuilderslimited306@gmail.com
						</p>
					</div>
				</footer>
			</div>
		</AboutUsStyle>
	);
};

export default AboutUs;
