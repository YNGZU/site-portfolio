import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
	title: 'Dinak Victor — Portfolio',
	description: 'A catalog of pet projects',
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body>{children}</body>
		</html>
	);
}
