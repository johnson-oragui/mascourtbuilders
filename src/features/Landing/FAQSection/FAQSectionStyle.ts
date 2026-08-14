'use client';

import styled from 'styled-components';

export const FAQSectionStyle = styled.section`
	padding: 4rem 1.5rem;
	max-width: 900px;
	margin: 4rem auto 0 auto;

	.section-header {
		text-align: center;
		margin-bottom: 2.5rem;
	}

	.section-title {
		font-size: 2rem;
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
		color: #f97316;
		font-size: 1rem;
	}

	.faq-accordion {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.faq-item {
		background: #1e293b;
		border: 1px solid rgba(249, 115, 22, 0.2);
		border-radius: 8px;
		overflow: hidden;
		cursor: pointer;
		transition:
			border-color 0.2s ease,
			box-shadow 0.2s ease;

		&:hover {
			border-color: rgba(249, 115, 22, 0.4);
		}

		&.open {
			border-color: #ea580c;
			box-shadow: 0 4px 15px rgba(234, 88, 12, 0.2);
		}
	}

	.faq-question {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 1.25rem 1.5rem;
		font-weight: 600;
		color: #ffffff;
		font-size: 1.05rem;

		.faq-icon {
			font-size: 1.5rem;
			color: #f97316;
			line-height: 1;
			margin-left: 1rem;
		}
	}

	.faq-answer {
		padding: 0 1.5rem 1.25rem;
		color: #94a3b8;
		font-size: 0.95rem;
		line-height: 1.6;
		border-top: 1px solid rgba(255, 255, 255, 0.05);
		padding-top: 1rem;
	}

	@media (max-width: 600px) {
		padding: 2.5rem 1rem;

		.section-title {
			font-size: 1.6rem;
		}

		.faq-question {
			padding: 1rem;
			font-size: 0.95rem;
		}

		.faq-answer {
			padding: 0 1rem 1rem;
		}
	}
`;
