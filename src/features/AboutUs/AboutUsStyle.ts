'use client';

import styled from 'styled-components';

export const AboutUsStyle = styled.div`
	font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
	color: #f8fafc;
	background: linear-gradient(135deg, #0b0f19 0%, #0f172a 60%, #1c100b 100%);
	min-height: 100vh;
	margin-top: 4rem;

	.container {
		max-width: 1100px;
		margin: 0 auto;
		padding: 3rem 1.5rem;
	}

	.hero-section {
		background: transparent;
		color: #ffffff;
		padding: 3rem 1.5rem 1rem;
		text-align: center;
	}

	.hero-title {
		font-size: 2.5rem;
		font-weight: 700;
		margin-bottom: 0.5rem;
		color: #ffffff;
	}

	.hero-subtitle {
		font-size: 1.2rem;
		color: #f97316;
		max-width: 600px;
		margin: 0 auto;
	}

	.section-title {
		font-size: 1.8rem;
		color: #ffffff;
		margin-bottom: 1.5rem;
		text-align: center;
		position: relative;

		&::after {
			content: '';
			display: block;
			width: 50px;
			height: 4px;
			background-color: #ea580c;
			margin: 0.5rem auto 0;
			border-radius: 2px;
		}
	}

	.about-intro {
		background: #1e293b;
		padding: 2.5rem;
		border-radius: 12px;
		border: 1px solid rgba(249, 115, 22, 0.2);
		box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
		margin-bottom: 3rem;
	}

	.intro-text {
		font-size: 1.05rem;
		margin-bottom: 1rem;
		color: #cbd5e1;

		strong {
			color: #ffedd5;
		}

		&:last-child {
			margin-bottom: 0;
		}
	}

	.services-section {
		margin-bottom: 3.5rem;
	}

	.services-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
		gap: 1.5rem;
	}

	.service-card {
		background: #1e293b;
		padding: 1.75rem;
		border-radius: 12px;
		border-top: 4px solid #ea580c;
		border-left: 1px solid rgba(249, 115, 22, 0.15);
		border-right: 1px solid rgba(249, 115, 22, 0.15);
		border-bottom: 1px solid rgba(249, 115, 22, 0.15);
		box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
		transition:
			transform 0.2s ease,
			box-shadow 0.2s ease,
			border-color 0.2s ease;

		&:hover {
			transform: translateY(-4px);
			box-shadow: 0 14px 28px -5px rgba(234, 88, 12, 0.2);
			border-color: rgba(249, 115, 22, 0.4);
		}

		h3 {
			font-size: 1.25rem;
			color: #ffedd5;
			margin-bottom: 0.75rem;
		}

		p {
			font-size: 0.95rem;
			color: #94a3b8;
		}
	}

	.why-us-section {
		margin-bottom: 3.5rem;
	}

	.why-us-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 1.5rem;
	}

	.why-us-item {
		background: #1e293b;
		padding: 1.5rem;
		border-radius: 12px;
		border-left: 4px solid #f97316;
		border-top: 1px solid rgba(249, 115, 22, 0.15);
		border-right: 1px solid rgba(249, 115, 22, 0.15);
		border-bottom: 1px solid rgba(249, 115, 22, 0.15);
		box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);

		h4 {
			font-size: 1.1rem;
			color: #ffedd5;
			margin-bottom: 0.5rem;
		}

		p {
			font-size: 0.95rem;
			color: #94a3b8;
		}
	}

	.contact-footer {
		background: #1e293b;
		color: #ffffff;
		padding: 2.5rem;
		border-radius: 12px;
		border: 1px solid rgba(249, 115, 22, 0.2);
		box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
		text-align: center;

		h3 {
			font-size: 1.4rem;
			margin-bottom: 1.25rem;
			color: #ffedd5;
		}
	}

	.contact-details {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 1.5rem;

		p {
			margin: 0;
			font-size: 0.95rem;
			color: #94a3b8;
			overflow-wrap: anywhere;

			strong {
				color: #f97316;
			}
		}
	}

	@media (max-width: 768px) {
		margin-top: 6rem;

		.container {
			padding: 1.5rem 1rem;
		}

		.hero-section {
			padding: 2rem 1rem 0.5rem;
		}

		.hero-title {
			font-size: 2rem;
		}

		.hero-subtitle {
			font-size: 1rem;
		}

		.about-intro,
		.contact-footer {
			padding: 1.75rem;
		}

		.contact-details {
			flex-direction: column;
			gap: 0.75rem;
		}
	}

	@media (max-width: 450px) {
		margin-top: 6rem;
		.hero-title {
			font-size: 1.75rem;
		}

		.section-title {
			font-size: 1.5rem;
		}

		.about-intro,
		.service-card,
		.why-us-item,
		.contact-footer {
			padding: 1.25rem;
			border-radius: 8px;
		}

		.why-us-grid {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 350px) {
		.container {
			padding: 1rem 0.75rem;
		}

		.about-intro,
		.service-card,
		.why-us-item,
		.contact-footer {
			padding: 1rem;
		}
	}
`;
