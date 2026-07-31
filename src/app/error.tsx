'use client';

import ErrorClient from '@/features/ErrorBoundaries/Error/Error';

export default function Error({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	return <ErrorClient error={error} reset={reset} />;
}
