'use client';

import styled, { keyframes } from 'styled-components';
import { BG_IMAGE } from '../../../../public/path/asset-paths';

const fadeUp = keyframes`
	from{
		opacity:0;
		transform:translateY(50px);
	}
	to{
		opacity:1;
		transform:translateY(0);
	}
`;

const fadeLeft = keyframes`
	from{
		opacity:0;
		transform:translateX(-60px);
	}
	to{
		opacity:1;
		transform:translateX(0);
	}
`;

const fadeRight = keyframes`
	from{
		opacity:0;
		transform:translateX(60px);
	}
	to{
		opacity:1;
		transform:translateX(0);
	}
`;

const rotateSlow = keyframes`
	from{
		transform:rotate(0deg);
	}
	to{
		transform:rotate(360deg);
	}
`;

const float = keyframes`
	0%{
		transform:translateY(0px);
	}
	50%{
		transform:translateY(-15px);
	}
	100%{
		transform:translateY(0px);
	}
`;

const moveGrid = keyframes`
	from{
		background-position:0 0;
	}
	to{
		background-position:120px 120px;
	}
`;

export const HeroSectionStyle = styled.section`
	position: relative;
	min-height: 100vh;
	overflow: hidden;
	background:
		linear-gradient(rgba(8, 15, 28, 0.85), rgba(8, 15, 28, 0.88)),
		url(${BG_IMAGE}) center/cover no-repeat;

	display: flex;
	align-items: center;
	max-width: 100%;
	width: 100%;

	.overlay {
		position: absolute;
		inset: 0;
		background: radial-gradient(circle at right, #f59e0b25, transparent 45%);
		z-index: 1;
		max-width: 100%;
		width: 100%;
	}

	.blueprint {
		position: absolute;
		inset: 0;
		z-index: 1;
		opacity: 0.07;
		max-width: 100%;
		width: 100%;

		background-image:
			linear-gradient(#ffffff 1px, transparent 1px),
			linear-gradient(90deg, #ffffff 1px, transparent 1px);

		background-size: 60px 60px;

		animation: ${moveGrid} 12s linear infinite;
	}

	.content_container {
		position: relative;
		z-index: 2;

		width: min(1300px, 92%);
		margin: auto;

		display: grid;
		grid-template-columns: 1.1fr 0.9fr;
		align-items: center;
		gap: 80px;

		max-width: 100%;
	}

	.left_section {
		animation: ${fadeLeft} 1s ease;
	}

	.company_tag {
		display: inline-flex;
		align-items: center;
		gap: 10px;

		padding: 12px 22px;

		border-radius: 50px;

		background: #f59e0b;

		color: #fff;
		font-weight: 600;
		margin: 30px 0 30px 0;
	}

	h1 {
		color: white;
		font-size: 4.5rem;
		line-height: 1.1;
		margin-bottom: 25px;
		animation: ${fadeUp} 1.2s ease;
	}

	h1 span {
		color: #f59e0b;
	}

	p {
		color: #d8d8d8;
		line-height: 1.8;
		font-size: 1.1rem;
		max-width: 620px;
		animation: ${fadeUp} 1.5s ease;
	}

	.buttons {
		display: flex;
		gap: 20px;
		margin-top: 45px;
		animation: ${fadeUp} 1.8s ease;
	}

	button {
		border: none;
		cursor: pointer;
		font-size: 1rem;
		transition: 0.35s;
	}

	.primary_btn {
		display: flex;
		align-items: center;
		gap: 12px;

		padding: 18px 34px;

		background: #f59e0b;
		color: white;
		border-radius: 8px;
		font-weight: 600;
	}

	.primary_btn:hover {
		transform: translateY(-5px);
	}

	.secondary_btn {
		padding: 18px 34px;
		border: 2px solid white;
		color: white;
		background: transparent;
		border-radius: 8px;
	}

	.secondary_btn:hover {
		background: white;
		color: #111827;
	}

	.stats {
		display: flex;
		gap: 60px;
		margin-top: 70px;
		animation: ${fadeUp} 2.2s ease;
	}

	.stat h2 {
		color: #f59e0b;
		font-size: 2.2rem;
	}

	.stat span {
		color: #d9d9d9;
	}

	.right_section {
		animation: ${fadeRight} 1.2s ease;
	}

	.image_wrapper {
		position: relative;
		width: 100%;
		display: flex;
		justify-content: center;
	}

	.image_wrapper img {
		width: 100%;
		max-width: 550px;
		position: relative;
		z-index: 2;
		animation: ${float} 6s ease-in-out infinite;
	}

	.experience_badge {
		position: absolute;
		left: -10px;
		bottom: 40px;

		background: white;

		padding: 20px 28px;
		border-radius: 15px;
		z-index: 3;

		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);

		animation: ${float} 5s ease-in-out infinite;
	}

	.experience_badge h3 {
		color: #f59e0b;
		font-size: 2rem;
	}

	.experience_badge span {
		color: #555;
		font-weight: 500;
	}

	.circle_one {
		position: absolute;
		width: 500px;
		height: 500px;

		border: 2px dashed rgba(245, 158, 11, 0.35);

		border-radius: 50%;

		animation: ${rotateSlow} 35s linear infinite;
	}

	.circle_two {
		position: absolute;
		width: 380px;
		height: 380px;

		border: 2px solid rgba(255, 255, 255, 0.12);

		border-radius: 50%;

		animation: ${rotateSlow} 25s linear infinite reverse;
	}

	@media (max-width: 1024px) {
		.content_container {
			grid-template-columns: 1fr;
			text-align: center;
		}

		.left_section {
			display: flex;
			flex-direction: column;
			align-items: center;
		}

		p {
			max-width: 700px;
		}

		.stats {
			justify-content: center;
		}

		.experience_badge {
			left: 20px;
		}
	}

	@media (max-width: 768px) {
		margin-top: 40px;
		h1 {
			font-size: 3rem;
		}

		.buttons {
			flex-direction: column;
			width: 100%;
		}

		button {
			width: 100%;
		}

		.stats {
			flex-wrap: wrap;
			gap: 30px;
		}

		.circle_one {
			width: 340px;
			height: 340px;
		}

		.circle_two {
			width: 260px;
			height: 260px;
		}
	}

	@media (max-width: 520px) {
		margin-top: 50px;
	}
	@media (max-width: 480px) {
		h1 {
			font-size: 2.4rem;
		}

		.company_tag {
			font-size: 0.9rem;
		}

		.stats {
			justify-content: space-around;
			width: 100%;
		}

		.experience_badge {
			padding: 15px 18px;
		}
	}
`;
