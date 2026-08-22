'use client';

import styled from 'styled-components';

export const ProjectsStyle = styled.div`
	font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
	color: #f8fafc;
	background: linear-gradient(135deg, #0b0f19 0%, #0f172a 60%, #1c100b 100%);
	min-height: 100vh;
	padding: 4rem 1.5rem;
	margin-top: 4rem;

	.container {
		max-width: 1100px;
		margin: 0 auto;
	}

	.breadcrumb {
		margin-bottom: 1.5rem;

		.back-link {
			color: #ea580c;
			text-decoration: none;
			font-weight: 600;
			font-size: 0.95rem;
			transition: color 0.2s ease;

			&:hover {
				color: #f97316;
				text-decoration: underline;
			}
		}
	}

	.project-header {
		margin-bottom: 2.5rem;

		.status-badge {
			display: inline-block;
			background-color: #ea580c;
			color: #ffffff;
			font-size: 0.75rem;
			font-weight: 700;
			text-transform: uppercase;
			padding: 0.35rem 0.8rem;
			border-radius: 20px;
			margin-bottom: 0.75rem;
		}

		.project-title {
			font-size: 2.4rem;
			font-weight: 700;
			color: #ffffff;
			margin-bottom: 0.5rem;
			line-height: 1.25;
		}

		.project-location {
			font-size: 1.1rem;
			color: #94a3b8;
			margin: 0;
		}
	}

	.project-grid {
		display: grid;
		grid-template-columns: 2fr 1fr;
		gap: 2.5rem;
		align-items: start;
	}

	.main-content {
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	.featured-image-wrapper {
		width: 100%;
		max-height: 420px;
		border-radius: 12px;
		overflow: hidden;
		border: 1px solid rgba(249, 115, 22, 0.2);
		box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);

		.featured-image {
			width: 100%;
			height: 100%;
			object-fit: cover;
			display: block;
		}
	}

	.info-block {
		background: #1e293b;
		padding: 1.75rem 2rem;
		border-radius: 12px;
		border: 1px solid rgba(249, 115, 22, 0.15);

		h2 {
			font-size: 1.35rem;
			color: #ffedd5;
			margin-bottom: 1rem;
			position: relative;

			&::after {
				content: '';
				display: block;
				width: 35px;
				height: 3px;
				background-color: #ea580c;
				margin-top: 0.4rem;
				border-radius: 2px;
			}
		}

		p {
			color: #cbd5e1;
			font-size: 1rem;
			line-height: 1.7;
			margin: 0;
		}

		ul {
			margin: 0;
			padding-left: 1.25rem;
			color: #cbd5e1;

			li {
				margin-bottom: 0.6rem;
				line-height: 1.6;

				&:last-child {
					margin-bottom: 0;
				}
			}
		}
	}

	.gallery-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
		gap: 1rem;
		margin-top: 1rem;
	}

	.gallery-item {
		height: 140px;
		border-radius: 8px;
		overflow: hidden;
		border: 1px solid rgba(255, 255, 255, 0.1);

		img {
			width: 100%;
			height: 100%;
			object-fit: cover;
			transition: transform 0.3s ease;

			&:hover {
				transform: scale(1.06);
			}
		}
	}

	.sidebar {
		position: sticky;
		top: 2rem;
	}

	.spec-card {
		background: #1e293b;
		border-radius: 12px;
		padding: 1.75rem;
		border: 1px solid rgba(249, 115, 22, 0.2);
		box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);

		h3 {
			font-size: 1.2rem;
			color: #ffffff;
			margin-bottom: 1.25rem;
			padding-bottom: 0.75rem;
			border-bottom: 1px solid rgba(255, 255, 255, 0.1);
		}
	}

	.spec-item {
		display: flex;
		flex-direction: column;
		margin-bottom: 1rem;

		&:last-of-type {
			margin-bottom: 1.5rem;
		}

		.spec-label {
			font-size: 0.8rem;
			text-transform: uppercase;
			letter-spacing: 0.5px;
			color: #94a3b8;
			margin-bottom: 0.2rem;
		}

		.spec-value {
			font-size: 0.95rem;
			color: #f8fafc;
			font-weight: 600;

			&.highlight {
				color: #f97316;
			}
		}
	}

	.cta-box {
		background: #0f172a;
		padding: 1.25rem;
		border-radius: 8px;
		border-left: 3px solid #ea580c;
		text-align: center;

		p {
			font-size: 0.88rem;
			color: #cbd5e1;
			margin-bottom: 1rem;
		}

		.contact-btn {
			display: inline-block;
			width: 100%;
			padding: 0.7rem 1rem;
			background-color: #ea580c;
			color: #ffffff;
			text-decoration: none;
			font-weight: 600;
			font-size: 0.9rem;
			border-radius: 6px;
			transition: background-color 0.2s ease;

			&:hover {
				background-color: #f97316;
			}
		}
	}

	@media (max-width: 900px) {
		.project-grid {
			grid-template-columns: 1fr;
		}

		.sidebar {
			position: static;
		}
	}

	@media (max-width: 600px) {
		padding: 2.5rem 1rem;

		.project-header .project-title {
			font-size: 1.8rem;
		}

		.info-block {
			padding: 1.25rem 1.5rem;
		}

		.featured-image-wrapper {
			max-height: 280px;
		}
	}
`;
