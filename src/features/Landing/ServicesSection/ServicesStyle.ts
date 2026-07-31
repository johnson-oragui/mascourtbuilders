'use client';

import styled, { keyframes } from 'styled-components';

const fadeUp = keyframes`
  from{
  opacity:0;
  transform:translateY(40px);
  }
  to{
  opacity:1;
  transform:translateY(0);
  }
`;

const gridMove = keyframes`
  from{
  background-position:0 0;
  }
  to{
  background-position:80px 80px;
  }
`;

export const ServicesStyle = styled.section`
	position: relative;
	overflow: hidden;
	padding: 120px 0;
	background: #07101d;

	.background_grid {
		position: absolute;
		inset: 0;

		background-image:
			linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);

		background-size: 60px 60px;

		opacity: 0.4;

		animation: ${gridMove} 15s linear infinite;
	}

	.container {
		position: relative;
		z-index: 2;

		width: min(1250px, 92%);
		margin: auto;
	}

	.section_tag {
		display: inline-block;

		padding: 12px 24px;

		background: #f59e0b;
		color: white;

		border-radius: 30px;

		font-weight: 600;
	}

	h2 {
		margin: 25px 0;

		font-size: 3rem;

		color: white;
	}

	.intro {
		max-width: 750px;

		line-height: 1.8;

		color: #b7bcc5;

		margin-bottom: 70px;
	}

	.services {
		display: grid;

		gap: 30px;
	}

	.service_card {
		display: grid;

		grid-template-columns: 90px 90px 1fr;

		gap: 30px;

		padding: 40px;

		background: rgba(255, 255, 255, 0.04);
		backdrop-filter: blur(10px);

		border-radius: 20px;

		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.06);

		transition: 0.4s;

		animation: ${fadeUp} 0.8s ease;

		border-left: 5px solid transparent;
	}

	.service_card:hover {
		transform: translateY(-8px);

		border-left-color: #f59e0b;

		background: rgba(255, 255, 255, 0.08);

		box-shadow:
			0 20px 50px rgba(0, 0, 0, 0.35),
			0 0 30px rgba(245, 158, 11, 0.12);
	}

	.number {
		font-size: 2.5rem;

		font-weight: 800;

		color: rgba(245, 158, 11, 0.18);
	}

	.icon {
		width: 70px;
		height: 70px;

		display: flex;
		align-items: center;
		justify-content: center;

		border-radius: 50%;

		background: #f59e0b;

		color: white;

		font-size: 28px;

		box-shadow:
			0 0 0 8px rgba(245, 158, 11, 0.08),
			0 12px 30px rgba(245, 158, 11, 0.25);
	}

	.content h3 {
		margin-bottom: 18px;

		font-size: 1.6rem;

		color: white;
	}

	.content p {
		line-height: 1.9;

		color: #c7d0db;
	}

	.bottom_text {
		margin-top: 80px;

		text-align: center;

		font-size: 1.4rem;

		font-weight: 600;

		letter-spacing: 2px;

		color: #f59e0b;
	}

	@media (max-width: 900px) {
		.service_card {
			grid-template-columns: 1fr;
			text-align: center;
		}

		.icon {
			margin: auto;
		}
	}

	@media (max-width: 600px) {
		padding: 90px 0;

		h2 {
			font-size: 2.2rem;
		}

		.content h3 {
			font-size: 1.35rem;
		}
	}
`;
