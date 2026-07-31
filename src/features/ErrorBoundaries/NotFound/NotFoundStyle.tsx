'use client';

import styled from 'styled-components';
import { BG_IMAGE } from '../../../../public/path/asset-paths';

export const NotFoundStyle = styled.main`
	min-height: 100vh;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 24px;
	background-color: #0d1117;
	background:
		linear-gradient(rgba(8, 15, 28, 0.85), rgba(8, 15, 28, 0.88)),
		url(${BG_IMAGE}) center/cover no-repeat;
	color: #f0f6fc;
	font-family:
		-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial,
		sans-serif;

	.content {
		max-width: 480px;
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.code {
		font-size: 10rem;
		font-weight: 800;
		line-height: 1;
		letter-spacing: -0.05em;
		color: #f59e0b;
		border-radius: 4px;
		margin-bottom: 12px;
	}

	h1 {
		font-size: 2rem;
		font-weight: 700;
		margin: 0 0 12px 0;
		color: #ffffff;
	}

	p {
		font-size: 1rem;
		line-height: 1.5;
		color: #8b949e;
		margin: 0 0 32px 0;
	}

	.home-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 12px 24px;
		font-size: 0.95rem;
		font-weight: 600;
		color: #ffffff;
		background-color: #f59e0b;
		border-radius: 6px;
		text-decoration: none;
		transition:
			background-color 0.2s ease,
			transform 0.1s ease;

		&:hover {
			background-color: #2ea043;
		}

		&:active {
			transform: scale(0.98);
		}
	}
`;
