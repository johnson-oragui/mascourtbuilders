'use client';

import GlobalError from '@/features/ErrorBoundaries/GlobalError/GlobalError';

export default function GlobalErrorPage({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	return <GlobalError reset={reset} error={error} />;
}
