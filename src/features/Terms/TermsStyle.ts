'use client';

import styled from 'styled-components';

export const TermsStyle = styled.div`
	font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
	color: #f8fafc;
	line-height: 1.7;
	background: linear-gradient(135deg, #0b0f19 0%, #0f172a 60%, #1c100b 100%);
	min-height: 100vh;
	margin-top: 4rem;

	.container {
		max-width: 900px;
		margin: 0 auto;
		padding: 2rem 1.5rem 4rem;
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
		font-size: 1.15rem;
		color: #f97316;
		max-width: 650px;
		margin: 0 auto;
	}

	.content-card {
		background: #1e293b;
		padding: 3rem 2.5rem;
		border-radius: 12px;
		border: 1px solid rgba(249, 115, 22, 0.2);
		box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
	}

	.effective-date {
		color: #94a3b8;
		font-size: 0.9rem;
		margin-bottom: 2rem;
		padding-bottom: 1rem;
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);

		strong {
			color: #ea580c;
		}
	}

	.policy-section {
		margin-bottom: 2.25rem;

		&:last-child {
			margin-bottom: 0;
		}

		h2 {
			font-size: 1.35rem;
			color: #ffedd5;
			margin-bottom: 0.75rem;
			position: relative;
		}

		p {
			color: #cbd5e1;
			font-size: 0.98rem;
			margin-bottom: 0.75rem;
		}

		ul {
			margin: 0.5rem 0 1rem 1.25rem;
			padding: 0;
			color: #cbd5e1;

			li {
				margin-bottom: 0.5rem;
				font-size: 0.95rem;

				strong {
					color: #f97316;
				}
			}
		}
	}

	.contact-box {
		background: #0f172a;
		padding: 1.25rem 1.5rem;
		border-radius: 8px;
		border-left: 4px solid #ea580c;
		margin-top: 1rem;

		p {
			margin: 0 0 0.4rem 0;
			font-size: 0.95rem;
			color: #cbd5e1;

			&:last-child {
				margin-bottom: 0;
			}

			strong {
				color: #ffffff;
			}

			a {
				color: #f97316;
				text-decoration: none;
				transition: color 0.2s;

				&:hover {
					color: #fb923c;
					text-decoration: underline;
				}
			}
		}
	}

	@media (max-width: 768px) {
		margin-top: 2rem;

		.container {
			padding: 1.5rem 1rem 3rem;
		}

		.hero-title {
			font-size: 2rem;
		}

		.hero-subtitle {
			font-size: 1rem;
		}

		.content-card {
			padding: 2rem 1.5rem;
		}
	}

	@media (max-width: 450px) {
		.hero-title {
			font-size: 1.75rem;
		}

		.content-card {
			padding: 1.25rem;
			border-radius: 8px;
		}

		.policy-section h2 {
			font-size: 1.15rem;
		}

		.policy-section ul {
			margin-left: 1rem;
		}
	}

	@media (max-width: 350px) {
		.container {
			padding: 1rem 0.75rem 2rem;
		}

		.content-card {
			padding: 1rem;
		}
	}
`;
