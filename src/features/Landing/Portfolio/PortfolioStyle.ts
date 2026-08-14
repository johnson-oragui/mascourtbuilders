'use client';

import styled from 'styled-components';

export const PortfolioStyle = styled.section`
	font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
	color: #f8fafc;
	background: linear-gradient(135deg, #0b0f19 0%, #0f172a 60%, #1c100b 100%);
	padding: 4rem 1.5rem;

	.container {
		max-width: 1100px;
		margin: 0 auto;
	}

	.portfolio-header {
		text-align: center;
		margin-bottom: 3rem;
	}

	.section-title {
		font-size: 2.2rem;
		font-weight: 700;
		color: #ffffff;
		margin-bottom: 0.5rem;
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

	.section-subtitle {
		font-size: 1.1rem;
		color: #f97316;
		max-width: 600px;
		margin: 0 auto;
	}

	.projects-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
		gap: 1.75rem;
	}

	.project-card {
		background: #1e293b;
		border-radius: 12px;
		border: 1px solid rgba(249, 115, 22, 0.2);
		overflow: hidden;
		text-decoration: none;
		display: flex;
		flex-direction: column;
		box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
		transition:
			transform 0.25 ease,
			border-color 0.25s ease,
			box-shadow 0.25s ease;

		&:hover {
			transform: translateY(-6px);
			border-color: #f97316;
			box-shadow: 0 14px 30px -5px rgba(234, 88, 12, 0.25);

			.card-image {
				transform: scale(1.05);
			}

			.view-details {
				color: #f97316;

				.arrow {
					transform: translateX(4px);
				}
			}
		}
	}

	.card-image-wrapper {
		position: relative;
		width: 100%;
		height: 200px;
		overflow: hidden;
		background-color: #0f172a;
	}

	.card-image {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.3s ease;
	}

	.status-badge {
		position: absolute;
		top: 12px;
		right: 12px;
		background-color: #ea580c;
		color: #ffffff;
		font-size: 0.75rem;
		font-weight: 700;
		text-transform: uppercase;
		padding: 0.3rem 0.7rem;
		border-radius: 20px;
		box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
	}

	.card-content {
		padding: 1.5rem;
		display: flex;
		flex-direction: column;
		flex-grow: 1;
	}

	.project-title {
		font-size: 1.15rem;
		font-weight: 600;
		color: #ffffff;
		margin-bottom: 1rem;
		line-height: 1.4;
	}

	.meta-list {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		margin-bottom: 1.5rem;
		flex-grow: 1;
	}

	.meta-item {
		font-size: 0.88rem;
		color: #cbd5e1;
		margin: 0;

		span {
			color: #94a3b8;
			font-weight: 600;
		}
	}

	.view-details {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		font-size: 0.9rem;
		font-weight: 600;
		color: #ea580c;
		margin-top: auto;
		padding-top: 0.75rem;
		border-top: 1px solid rgba(255, 255, 255, 0.08);
		transition: color 0.2s ease;

		.arrow {
			transition: transform 0.2s ease;
		}
	}

	@media (max-width: 768px) {
		padding: 3rem 1rem;

		.section-title {
			font-size: 1.8rem;
		}

		.section-subtitle {
			font-size: 1rem;
		}

		.projects-grid {
			grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
			gap: 1.25rem;
		}
	}

	@media (max-width: 450px) {
		.projects-grid {
			grid-template-columns: 1fr;
		}

		.card-image-wrapper {
			height: 180px;
		}

		.card-content {
			padding: 1.25rem;
		}
	}
`;
