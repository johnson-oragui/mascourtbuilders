'use client';

import Link from 'next/link';
import { NotFoundStyle } from './NotFoundStyle';

export default function NotFound() {
	return (
		<NotFoundStyle>
			<div className="content">
				<span className="code">404</span>
				<h1>Page not found</h1>
				<p>
					Sorry, we couldn’t find the page you’re looking for. It might have
					been moved or deleted.
				</p>
				<Link href="/" className="home-btn">
					Back to homepage
				</Link>
			</div>
		</NotFoundStyle>
	);
}
