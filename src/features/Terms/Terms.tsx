'use client';

import { TermsStyle } from './TermsStyle';

const Terms = () => {
	return (
		<TermsStyle>
			<header className="hero-section">
				<div className="hero-content">
					<h1 className="hero-title">Terms of Service</h1>
					<p className="hero-subtitle">
						Please read these terms and conditions carefully before using our
						services or website.
					</p>
				</div>
			</header>

			<div className="container">
				<div className="content-card">
					<p className="effective-date">
						<strong>Effective Date:</strong> August 14, 2026
					</p>

					<section className="policy-section">
						<h2>1. Acceptance of Terms</h2>
						<p>
							By accessing our website, inquiring about our services, or
							engaging <strong>Mascourt Builders Limited</strong>{' '}
							(&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot; or
							&quot;our&quot;) for civil engineering consultancy, urban
							planning, surveying, or project management services, you agree to
							be bound by these Terms of Service. If you do not agree, please
							refrain from using our services.
						</p>
					</section>

					<section className="policy-section">
						<h2>2. Scope of Services</h2>
						<p>
							Mascourt Builders Limited provides professional engineering,
							surveying, planning, and construction management solutions.
							Specific deliverables, project schedules, material costs, and
							payment milestones are governed by formal individual contracts and
							service agreements executed between the Company and the Client.
						</p>
					</section>

					<section className="policy-section">
						<h2>3. Client Obligations</h2>
						<p>
							To ensure successful project execution and safety compliance,
							clients agree to:
						</p>
						<ul>
							<li>
								Provide accurate, complete, and timely land, site, and
								structural specifications.
							</li>
							<li>
								Grant necessary physical site access for survey teams and field
								engineers.
							</li>
							<li>
								Obtain or assist in securing mandatory government land titles,
								approvals, and permits required by law.
							</li>
							<li>
								Adhere to agreed payment schedules outlined in the specific
								project contract.
							</li>
						</ul>
					</section>

					<section className="policy-section">
						<h2>4. Intellectual Property</h2>
						<p>
							All engineering designs, structural drawings, topographical maps,
							feasibility reports, and digital content produced by Mascourt
							Builders Limited remain the intellectual property of the Company
							until all contractual fees and financial obligations have been
							fully settled by the client.
						</p>
					</section>

					<section className="policy-section">
						<h2>5. Limitation of Liability</h2>
						<p>
							While Mascourt Builders Limited exercises strict quality control,
							professional care, and engineering precision on all projects, the
							Company shall not be liable for delays, losses, or structural
							damages caused by:
						</p>
						<ul>
							<li>
								Inaccurate or falsified site/land data provided by the client or
								third parties.
							</li>
							<li>
								Unforeseen natural disasters, extreme weather events, or acts of
								God (Force Majeure).
							</li>
							<li>
								Unauthorized structural alterations made by third parties
								without our written consent.
							</li>
						</ul>
					</section>

					<section className="policy-section">
						<h2>6. Payment & Cancellation</h2>
						<p>
							All invoices must be settled according to the milestone schedule
							detailed in your formal engagement agreement. Delays in payment
							may result in temporary suspension of site operations or
							engineering consultancy. Cancellation terms are defined per
							individual contract.
						</p>
					</section>

					<section className="policy-section">
						<h2>7. Governing Law</h2>
						<p>
							These Terms and any project contracts entered into with Mascourt
							Builders Limited shall be governed by and construed in accordance
							with the laws of the <strong>Federal Republic of Nigeria</strong>.
						</p>
					</section>

					<section className="policy-section">
						<h2>8. Contact Information</h2>
						<p>
							For questions or formal inquiries regarding these Terms of
							Service, please contact us:
						</p>

						<div className="contact-box">
							<p>
								<strong>Mascourt Builders Limited</strong>
							</p>
							<p>11, Adana Lane, Yaba, Lagos State, Nigeria</p>
							<p>
								Phone: <a href="tel:08063052229">0806 305 2229</a> /{' '}
								<a href="tel:08054723209">0805 472 3209</a>
							</p>
							<p>
								Email:{' '}
								<a href="mailto:mascourtbuilderslimited306@gmail.com">
									mascourtbuilderslimited306@gmail.com
								</a>
							</p>
						</div>
					</section>
				</div>
			</div>
		</TermsStyle>
	);
};

export default Terms;
