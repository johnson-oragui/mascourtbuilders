'use client';

import styled from 'styled-components';

export const FAQStyle = styled.div`
	font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
	color: #f8fafc;
	background: linear-gradient(135deg, #0b0f19 0%, #0f172a 60%, #1c100b 100%);
	min-height: 100vh;
	margin-top: 4rem;

	.hero-section {
		padding: 3rem 1.5rem 1rem;
		text-align: center;
	}

	.hero-title {
		font-size: 2.5rem;
		font-weight: 700;
		color: #ffffff;
		margin-bottom: 0.5rem;
	}

	.hero-subtitle {
		font-size: 1.15rem;
		color: #f97316;
		max-width: 650px;
		margin: 0 auto 2rem;
	}

	.search-box {
		max-width: 550px;
		margin: 0 auto;

		input {
			width: 100%;
			padding: 0.85rem 1.25rem;
			background: #1e293b;
			border: 1px solid rgba(249, 115, 22, 0.3);
			border-radius: 30px;
			color: #ffffff;
			font-size: 1rem;
			outline: none;
			transition:
				border-color 0.2s,
				box-shadow 0.2s;

			&:focus {
				border-color: #ea580c;
				box-shadow: 0 0 0 3px rgba(234, 88, 12, 0.25);
			}

			&::placeholder {
				color: #64748b;
			}
		}
	}

	.container {
		max-width: 1000px;
		margin: 0 auto;
		padding: 2rem 1.5rem 4rem;
	}

	/* Category Filter Tabs */
	.category-tabs {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.75rem;
		margin-bottom: 2.5rem;
	}

	.tab-btn {
		background: #1e293b;
		color: #94a3b8;
		border: 1px solid rgba(255, 255, 255, 0.1);
		padding: 0.6rem 1.2rem;
		border-radius: 20px;
		font-size: 0.9rem;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.2s ease;

		&:hover {
			color: #ffffff;
			border-color: rgba(249, 115, 22, 0.4);
		}

		&.active {
			background: #ea580c;
			color: #ffffff;
			border-color: #ea580c;
			box-shadow: 0 4px 12px rgba(234, 88, 12, 0.3);
		}
	}

	.faq-list {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		margin-bottom: 3.5rem;
	}

	.faq-card {
		background: #1e293b;
		border: 1px solid rgba(249, 115, 22, 0.2);
		border-radius: 12px;
		padding: 1.5rem;
		cursor: pointer;
		box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.4);
		transition: all 0.2s ease;

		&:hover {
			border-color: rgba(249, 115, 22, 0.4);
		}

		&.expanded {
			border-color: #f97316;
			box-shadow: 0 10px 25px -5px rgba(234, 88, 12, 0.2);
		}
	}

	.card-header {
		display: flex;
		align-items: center;
		gap: 1rem;

		.category-tag {
			background: rgba(249, 115, 22, 0.15);
			color: #f97316;
			font-size: 0.75rem;
			font-weight: 700;
			padding: 0.25rem 0.6rem;
			border-radius: 4px;
			text-transform: uppercase;
			white-space: nowrap;
		}

		h3 {
			font-size: 1.1rem;
			color: #ffffff;
			margin: 0;
			flex-grow: 1;
		}

		.toggle-icon {
			color: #f97316;
			font-size: 0.8rem;
		}
	}

	.card-body {
		margin-top: 1rem;
		padding-top: 1rem;
		border-top: 1px solid rgba(255, 255, 255, 0.08);

		p {
			color: #cbd5e1;
			margin: 0;
			font-size: 0.95rem;
			line-height: 1.6;
		}
	}

	.no-results {
		text-align: center;
		padding: 3rem 1rem;
		color: #94a3b8;
		background: #1e293b;
		border-radius: 12px;
		border: 1px dashed rgba(249, 115, 22, 0.3);
	}

	.contact-cta {
		background: linear-gradient(135deg, #1e293b 0%, #2a150c 100%);
		border: 1px solid #ea580c;
		border-radius: 12px;
		padding: 2.5rem 1.5rem;
		text-align: center;

		h3 {
			font-size: 1.5rem;
			color: #ffffff;
			margin-bottom: 0.5rem;
		}

		p {
			color: #cbd5e1;
			margin-bottom: 1.5rem;
			font-size: 0.95rem;
		}

		.cta-btn {
			display: inline-block;
			background-color: #ea580c;
			color: #ffffff;
			font-weight: 600;
			padding: 0.8rem 1.75rem;
			border-radius: 6px;
			text-decoration: none;
			transition:
				background-color 0.2s ease,
				box-shadow 0.2s ease;

			&:hover {
				background-color: #c2410c;
				box-shadow: 0 4px 12px rgba(234, 88, 12, 0.4);
			}
		}
	}

	@media (max-width: 768px) {
		margin-top: 2rem;

		.hero-title {
			font-size: 2rem;
		}

		.card-header {
			flex-wrap: wrap;

			.category-tag {
				margin-bottom: 0.25rem;
			}

			h3 {
				width: 100%;
				font-size: 1rem;
				order: 2;
			}

			.toggle-icon {
				order: 1;
				margin-left: auto;
			}
		}
	}

	@media (max-width: 450px) {
		.container {
			padding: 1rem 0.75rem 3rem;
		}

		.faq-card,
		.contact-cta {
			padding: 1.25rem;
		}

		.tab-btn {
			font-size: 0.8rem;
			padding: 0.5rem 0.9rem;
		}
	}
`;
