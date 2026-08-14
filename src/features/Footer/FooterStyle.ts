'use client';

import styled, { keyframes } from 'styled-components';

const fadeUp = keyframes`
	from{
		opacity:0;
		transform:translateY(30px);
	}
	to{
		opacity:1;
		transform:translateY(0);
	}
`;

const moveGrid = keyframes`
	from{
		background-position:0 0;
	}
	to{
		background-position:80px 80px;
	}
`;

const pulse = keyframes`
	0%{
		transform:scale(1);
	}
	50%{
		transform:scale(1.08);
	}
	100%{
		transform:scale(1);
	}
`;

export const FooterStyle = styled.footer`
	position: relative;
	overflow: hidden;
	background: #07101d;
	color: white;
	margin-top: 2px;

	&::before {
		content: '';
		position: absolute;
		inset: 0;

		background-image:
			linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);

		background-size: 50px 50px;

		opacity: 0.35;

		animation: ${moveGrid} 10s linear infinite;
	}

	&::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 4px;

		background: linear-gradient(90deg, #f59e0b, #ffca4a, #f59e0b);
	}

	.footer_container {
		position: relative;
		z-index: 2;

		width: min(1300px, 92%);
		margin: auto;

		padding: 90px 0 30px;
	}

	.footer_top {
		display: grid;
		grid-template-columns: 2fr 1fr 1fr 1.4fr;
		gap: 60px;

		animation: ${fadeUp} 0.8s ease;
	}

	.footer_column {
		display: flex;
		flex-direction: column;
	}

	.footer_column h2 {
		font-size: 2rem;
		color: #f59e0b;
		margin-bottom: 20px;
	}

	.footer_column h3 {
		margin-bottom: 25px;
		color: white;
		font-size: 1.3rem;
		position: relative;
	}

	.footer_column h3::after {
		content: '';
		width: 45px;
		height: 3px;
		margin-top: 10px;
		display: block;
		background: #f59e0b;
	}

	.company p {
		color: #b7bcc5;
		line-height: 1.8;
		margin-bottom: 35px;
	}

	.footer_column a,
	.footer_column span {
		text-decoration: none;
		color: #b7bcc5;
		margin-bottom: 16px;
		transition: 0.3s;
		line-height: 1.7;
	}

	a {
		&.active {
			text-decoration: underline;
		}
	}

	.footer_column a:hover {
		color: #f59e0b;
		padding-left: 8px;
	}

	.socials {
		display: flex;
		gap: 15px;
	}

	.socials a {
		width: 48px;
		height: 48px;

		display: flex;
		justify-content: center;
		align-items: center;

		border-radius: 50%;
		background: #122033;

		color: white;
		font-size: 18px;

		transition: 0.35s;
	}

	.socials a:hover {
		background: #f59e0b;
		transform: translateY(-5px);
	}

	.contact_item {
		display: flex;
		gap: 16px;
		align-items: flex-start;
		margin-bottom: 22px;
		color: #b7bcc5;
	}

	.contact_item svg {
		color: #f59e0b;
		font-size: 18px;
		margin-top: 4px;

		animation: ${pulse} 3s infinite;
	}

	.footer_bottom {
		margin-top: 70px;
		padding-top: 30px;

		border-top: 1px solid rgba(255, 255, 255, 0.08);

		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: 20px;
	}

	.footer_bottom p,
	.footer_bottom span {
		color: #9da6b4;
	}

	@media (max-width: 1100px) {
		.footer_top {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 768px) {
		.footer_top {
			grid-template-columns: 1fr;
			gap: 50px;
		}

		.footer_bottom {
			flex-direction: column;
			text-align: center;
		}

		.footer_column h2 {
			font-size: 1.7rem;
		}
	}

	@media (max-width: 450px) {
		.footer_container {
			padding: 70px 0 25px;
		}

		.socials {
			flex-wrap: wrap;
		}

		.socials a {
			width: 42px;
			height: 42px;
		}
	}
`;
