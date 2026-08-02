import type { Metadata } from 'next';
import { headers } from 'next/headers';
import './globals.css';

type Locale = 'en' | 'ru';

const METADATA_TEXT: Record<Locale, { title: string; description: string }> = {
	en: {
		title: 'Dinak Victor — Portfolio',
		description: 'A catalog of pet projects',
	},
	ru: {
		title: 'Динак Виктор — Портфолио',
		description: 'Каталог пет-проектов',
	},
};

async function getLocale(): Promise<Locale> {
	const headersList = await headers();
	const acceptLanguage = headersList.get('accept-language') ?? '';
	return acceptLanguage.toLowerCase().startsWith('ru') ? 'ru' : 'en';
}

export async function generateMetadata(): Promise<Metadata> {
	const locale = await getLocale();
	return {
		title: METADATA_TEXT[locale].title,
		description: METADATA_TEXT[locale].description,
	};
}

export default async function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const locale = await getLocale();

	return (
		<html lang={locale}>
			<body>{children}</body>
		</html>
	);
}
