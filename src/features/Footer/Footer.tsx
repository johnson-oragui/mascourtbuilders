'use client';

import Link from 'next/link';
import { FooterStyle } from './FooterStyle';
import {
	FaFacebookF,
	FaInstagram,
	FaLinkedinIn,
	FaPhoneAlt,
	FaEnvelope,
	FaMapMarkerAlt,
} from 'react-icons/fa';

const Footer = () => {
	const year = new Date().getFullYear();

	return (
		<FooterStyle>
			<div className="footer_container">
				<div className="footer_top">
					<div className="footer_column company">
						<h2>Mascourt Builders Limited</h2>

						<p>
							Building quality infrastructure with integrity, innovation, and
							excellence. We deliver residential, commercial, and civil
							engineering projects that stand the test of time.
						</p>

						<div className="socials">
							<a href="#">
								<FaFacebookF />
							</a>

							<a href="#">
								<FaInstagram />
							</a>

							<a href="#">
								<FaLinkedinIn />
							</a>
						</div>
					</div>

					<div className="footer_column">
						<h3>Quick Links</h3>

						<Link href="/">Home</Link>
						<Link href="/about">About Us</Link>
						<Link href="/services">Services</Link>
						<Link href="/projects">Projects</Link>
						<Link href="/contact">Contact</Link>
					</div>

					<div className="footer_column">
						<h3>Our Services</h3>

						<span>Building Construction</span>
						<span>Civil Engineering</span>
						<span>Road Construction</span>
						<span>Project Management</span>
						<span>Structural Design</span>
					</div>

					<div className="footer_column contact">
						<h3>Contact Us</h3>

						<div className="contact_item">
							<FaPhoneAlt />
							<span>08063705229</span>
						</div>

						<div className="contact_item">
							<FaEnvelope />
							<a href="mailto:mascourtbuilderslimited306@gmail.com">
								<span>mascourtbuilderslimited306@gmail.com</span>
							</a>
						</div>

						<div className="contact_item">
							<FaMapMarkerAlt />
							<span>
								11, Adana Lane, Yaba,
								<br />
								Lagos State, Nigeria.
							</span>
						</div>
					</div>
				</div>

				<div className="footer_bottom">
					<p>© {year} Mascourt Builders Limited. All Rights Reserved.</p>

					<span>Designed with Excellence • Built with Precision</span>
				</div>
			</div>
		</FooterStyle>
	);
};

export default Footer;
