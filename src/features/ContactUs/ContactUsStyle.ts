"use client";

import styled from "styled-components";

export const ContactUsStyle = styled.div`
	font-family: "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
	color: #f8fafc;
	background: linear-gradient(135deg, #0b0f19 0%, #0f172a 60%, #1c100b 100%);
	min-height: 100vh;
	margin-top: 4rem;

	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;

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
		font-size: 1.15rem;
		color: #f59e0b;
		max-width: 650px;
		margin: 0 auto;
	}

	.contact-grid {
		// display: grid;
		// grid-template-columns: 1fr 1.3fr;
		// gap: 2rem;

		// @media (max-width: 868px) {
		// 	grid-template-columns: 1fr;
		// }
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.info-card {
		background: #1e293b;
		padding: 2.5rem;
		border-radius: 12px;
		border: 1px solid rgba(249, 115, 22, 0.2);
		box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);

		display: flex;
		flex-direction: column;
		align-items: center;

		h2 {
			font-size: 1.6rem;
			color: #ffffff;
			margin-bottom: 0.75rem;
		}

		.info-description {
			color: #cbd5e1;
			margin-bottom: 2rem;
			font-size: 0.95rem;
		}
	}

	.info-list {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;

		gap: 1.5rem;
		width: 100%;
	}

	.info-item {
		display: flex;
		align-items: flex-start;
		align-items: center;
		justify-content: center;

		gap: 1rem;
		width: 100%;

		.icon {
			font-size: 1.25rem;
			background: rgba(249, 115, 22, 0.15);
			color: #f97316;
			padding: 0.75rem;
			border-radius: 50%;
			display: flex;
			align-items: center;
			justify-content: center;
			flex-shrink: 0;
			border: 1px solid rgba(249, 115, 22, 0.3);
		}

		h3 {
			font-size: 1rem;
			color: #ffedd5;
			margin-bottom: 0.2rem;
		}

		p {
			font-size: 0.95rem;
			color: #94a3b8;
			margin: 0;
			overflow-wrap: anywhere;

			a {
				color: #f59e0b;
				text-decoration: none;
				transition: color 0.2s;

				&:hover {
					color: #fb923c;
					text-decoration: underline;
				}
			}
		}
	}

	.form-card {
		background: #1e293b;
		padding: 2.5rem;
		border-radius: 12px;
		border: 1px solid rgba(249, 115, 22, 0.2);
		box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);

		h2 {
			font-size: 1.6rem;
			color: #ffffff;
			margin-bottom: 1.5rem;
		}
	}

	.contact-form {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.form-row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1rem;

		@media (max-width: 550px) {
			grid-template-columns: 1fr;
		}
	}

	.form-group {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;

		label {
			font-size: 0.875rem;
			font-weight: 600;
			color: #e2e8f0;
		}

		input,
		textarea {
			width: 100%;
			padding: 0.75rem 0.9rem;
			background-color: #0f172a;
			border: 1px solid #334155;
			border-radius: 6px;
			font-size: 0.95rem;
			color: #f8fafc;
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

		textarea {
			resize: vertical;
		}
	}

	.submit-btn {
		background-color: #f59e0b;
		color: #ffffff;
		font-size: 1rem;
		font-weight: 600;
		padding: 0.85rem 1.5rem;
		border: none;
		border-radius: 6px;
		cursor: pointer;
		transition:
			background-color 0.2s ease,
			transform 0.1s ease,
			box-shadow 0.2s ease;
		margin-top: 0.5rem;

		&:hover {
			background-color: #c2410c;
			box-shadow: 0 4px 12px rgba(234, 88, 12, 0.35);
		}

		&:active {
			transform: scale(0.98);
		}
	}

	@media (max-width: 768px) {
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

		.info-card,
		.form-card {
			padding: 1.75rem;
		}
	}

	@media (max-width: 450px) {
		.hero-title {
			font-size: 1.75rem;
		}

		.info-card,
		.form-card {
			padding: 1.25rem;
			border-radius: 8px;
		}

		.info-item {
			gap: 0.75rem;

			.icon {
				padding: 0.5rem;
				font-size: 1.1rem;
			}
		}
	}

	@media (max-width: 350px) {
		.container {
			padding: 1rem 0.75rem;
		}

		.info-card,
		.form-card {
			padding: 1rem;
		}

		.submit-btn {
			width: 100%;
		}
	}
`;
