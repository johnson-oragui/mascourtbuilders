'use client';

import { PrivacyStyle } from './PrivacyStyle';

const Privacy = () => {
	return (
		<PrivacyStyle>
			<header className="hero-section">
				<div className="hero-content">
					<h1 className="hero-title">Privacy Policy</h1>
					<p className="hero-subtitle">
						How Mascourt Builders Limited collects, uses, and protects your
						personal information.
					</p>
				</div>
			</header>

			<div className="container">
				<div className="content-card">
					<p className="effective-date">
						<strong>Effective Date:</strong> August 14, 2026
					</p>

					<section className="policy-section">
						<h2>1. Introduction</h2>
						<p>
							Mascourt Builders Limited (&quot;we,&quot; &quot;our,&quot; or
							&quot;us&quot;) respects your privacy and is committed to
							protecting any personal information you share with us. This
							Privacy Policy outlines our practices regarding the collection,
							use, and disclosure of information when you visit our website,
							communicate with us, or utilize our civil engineering, surveying,
							planning, and project management services.
						</p>
					</section>

					<section className="policy-section">
						<h2>2. Information We Collect</h2>
						<p>
							We collect information to provide better services to our clients
							and site visitors. This includes:
						</p>
						<ul>
							<li>
								<strong>Personal Identification Information:</strong> Name,
								email address, phone number, physical address, and company
								details provided when contacting us or requesting a project
								quote.
							</li>
							<li>
								<strong>Project & Site Data:</strong> Technical details, land
								parameters, site survey inputs, and documentation shared during
								engineering and planning consultations.
							</li>
							<li>
								<strong>Technical & Usage Data:</strong> IP addresses, browser
								types, device information, and pages visited collected
								automatically via cookies and site analytics.
							</li>
						</ul>
					</section>

					<section className="policy-section">
						<h2>3. How We Use Your Information</h2>
						<p>
							Your information is processed for legitimate business purposes,
							including:
						</p>
						<ul>
							<li>
								Responding to your inquiries, quote requests, and project
								consultations.
							</li>
							<li>
								Executing engineering consultancy, urban planning, surveying,
								and project management contracts.
							</li>
							<li>
								Maintaining project records, billing, and regulatory compliance.
							</li>
							<li>
								Improving our website functionality, service delivery, and user
								experience.
							</li>
						</ul>
					</section>

					<section className="policy-section">
						<h2>4. Information Sharing & Disclosure</h2>
						<p>
							We do not sell, trade, or rent your personal information to third
							parties. We may share necessary information with:
						</p>
						<ul>
							<li>
								<strong>Regulatory Bodies & Public Authorities:</strong> When
								necessary for land planning approvals, environmental impact
								assessments, and regulatory compliance.
							</li>
							<li>
								<strong>Subcontractors & Partners:</strong> Trusted technical
								partners assisting in project execution under strict
								confidentiality agreements.
							</li>
							<li>
								<strong>Legal Requirements:</strong> When required by law or to
								protect the rights, property, and safety of Mascourt Builders
								Limited and our clients.
							</li>
						</ul>
					</section>

					<section className="policy-section">
						<h2>5. Data Security</h2>
						<p>
							We implement industry-standard physical, electronic, and
							managerial security measures to safeguard your personal data from
							unauthorized access, alteration, disclosure, or destruction.
							However, please note that no method of transmission over the
							internet or electronic storage is 100% secure.
						</p>
					</section>

					<section className="policy-section">
						<h2>6. Your Rights</h2>
						<p>Depending on applicable regulations, you have the right to:</p>
						<ul>
							<li>
								Access and request copies of the personal data we hold about
								you.
							</li>
							<li>
								Request corrections to any inaccurate or incomplete information.
							</li>
							<li>
								Request the deletion of your personal information, subject to
								legal and contractual retention requirements.
							</li>
						</ul>
					</section>

					<section className="policy-section">
						<h2>7. Contact Us</h2>
						<p>
							If you have any questions or concerns regarding this Privacy
							Policy, please contact our administrative office:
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
		</PrivacyStyle>
	);
};

export default Privacy;
