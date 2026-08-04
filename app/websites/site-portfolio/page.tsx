'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';

// ---------------------------------------------------------
// Types & Logic
// ---------------------------------------------------------

type Locale = 'en' | 'ru';

function useLocale(): Locale {
	const [locale, setLocale] = useState<Locale>('en');

	useEffect(() => {
		const browserLang = navigator.language ?? navigator.languages?.[0] ?? 'en';
		if (browserLang.toLowerCase().startsWith('ru')) {
			setLocale('ru');
		}
	}, []);

	return locale;
}

// ---------------------------------------------------------
// Content Data
// ---------------------------------------------------------

const PROJECT_DATA = {
	id: 'site-portfolio',
	path: '/websites/site-portfolio',
	accent: '#5FA8A0',
	stack: [
		'Next.js',
		'Node.js',
		'TypeScript',
		'TailwindCSS',
		'React',
		'Framer Motion',
	],
	date: new Date(2026, 6, 20),
	url: 'https://site-portfolio-delta-one.vercel.app',
	github: 'https://github.com/YNGZU/site-portfolio',
};

const TEXT: Record<
	Locale,
	{
		title: string;
		category: string;
		description: string;
		stackLabel: string;
		backLabel: string;
		featuresTitle: string;
		themeFeature: {
			title: string;
			desc: string;
		};
		langFeature: {
			title: string;
			desc: string;
		};
		footerBuiltWith: string;
		name: string;
	}
> = {
	en: {
		title: 'Site Portfolio',
		category: 'Web-sites',
		description:
			'A comprehensive portfolio website designed to showcase personal projects and technical skills. Built with a focus on performance, accessibility, and clean aesthetics.',
		stackLabel: 'Stack',
		backLabel: '← Back to Home',
		featuresTitle: 'Features & Capabilities',
		themeFeature: {
			title: 'System-aware Theme Switching',
			desc: 'The site automatically adapts to your system theme preferences, providing a seamless visual experience.',
		},
		langFeature: {
			title: 'Automatic Language Detection',
			desc: 'Supports multiple languages (English and Russian) with automatic detection based on browser settings.',
		},
		footerBuiltWith: 'built with Next.js, Tailwind CSS & Framer Motion',
		name: 'Dinak Victor',
	},
	ru: {
		title: 'Сайт Портфолио',
		category: 'Сайты',
		description:
			'Полноценный сайт-портфолио, созданный для демонстрации личных проектов и технических навыков. Разработан с упором на производительность, доступность и чистую эстетику.',
		stackLabel: 'Стек',
		backLabel: '← На главную',
		featuresTitle: 'Функции и возможности',
		themeFeature: {
			title: 'Смена темы под систему',
			desc: 'Сайт автоматически подстраивается под системные настройки темы, обеспечивая комфортный визуальный опыт.',
		},
		langFeature: {
			title: 'Автоматическое определение языка',
			desc: 'Поддержка нескольких языков (английский и русский) с автоматическим определением на основе настроек браузера.',
		},
		footerBuiltWith: 'сделано на Next.js, Tailwind CSS и Framer Motion',
		name: 'Динак Виктор',
	},
};

// ---------------------------------------------------------
// Shared Components
// ---------------------------------------------------------

function Tag({ children }: { children: ReactNode }) {
	return (
		<span className="rounded border border-line bg-surface px-2 py-1 font-mono text-[11px] tracking-wide text-ink-soft">
			{children}
		</span>
	);
}

function CategoryDot({ color }: { color: string }) {
	return (
		<span
			className="inline-block h-1.5 w-1.5 shrink-0 rounded-full"
			style={{ backgroundColor: color }}
			aria-hidden
		/>
	);
}

// ---------------------------------------------------------
// Carousel Component
// ---------------------------------------------------------

function Carousel({ images }: { images: string[] }) {
	const [index, setIndex] = useState(0);
	const reduceMotion = useReducedMotion();

	if (!images || images.length === 0) {
		return (
			<div className="aspect-video flex items-center justify-center bg-canvas/50">
				<span className="text-ink-faint font-mono text-xs">[ No images ]</span>
			</div>
		);
	}

	const next = () => setIndex(prev => (prev + 1) % images.length);
	const prev = () =>
		setIndex(prev => (prev - 1 + images.length) % images.length);

	return (
		<div className="relative group overflow-hidden rounded-lg border border-line bg-surface">
			<div className="relative aspect-video">
				<AnimatePresence mode="wait">
					<motion.img
						key={index}
						src={images[index]}
						initial={{ opacity: 0, x: reduceMotion ? 0 : 20 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: reduceMotion ? 0 : -20 }}
						transition={{ duration: 0.3 }}
						className="absolute inset-0 w-full h-full object-cover"
					/>
				</AnimatePresence>
			</div>

			{images.length > 1 && (
				<>
					{/* Navigation Arrows */}
					<button
						onClick={prev}
						className="cursor-pointer absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full bg-canvas/80 border border-line text-ink opacity-0 group-hover:opacity-100 transition-opacity hover:bg-surface"
					>
						←
					</button>
					<button
						onClick={next}
						className="cursor-pointer absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full bg-canvas/80 border border-line text-ink opacity-0 group-hover:opacity-100 transition-opacity hover:bg-surface"
					>
						→
					</button>

					{/* Dots Indicator */}
					<div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
						{images.map((_, i) => (
							<button
								key={i}
								onClick={() => setIndex(i)}
								className={`w-1.5 h-1.5 rounded-full transition-colors ${
									i === index ? 'bg-ink' : 'bg-ink/20 hover:bg-ink/40'
								}`}
							/>
						))}
					</div>
				</>
			)}
		</div>
	);
}

// ---------------------------------------------------------
// Feature Block Component
// ---------------------------------------------------------

function FeatureBlock({
	title,
	description,
	images,
	reduceMotion,
}: {
	title: string;
	description: string;
	images: string[];
	reduceMotion: boolean;
}) {
	return (
		<motion.div
			initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true }}
			transition={{ duration: 0.5 }}
			className="py-12"
		>
			<h3 className="text-xl font-semibold text-ink">{title}</h3>
			<p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
				{description}
			</p>

			<div className="mt-8">
				<Carousel images={images} />
			</div>
		</motion.div>
	);
}

// ---------------------------------------------------------
// Project Page Main Component
// ---------------------------------------------------------

export default function ProjectPage() {
	const reduceMotion = Boolean(useReducedMotion());
	const locale = useLocale();
	const text = TEXT[locale];

	const fadeUp = (delay: number) => ({
		initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 },
		animate: { opacity: 1, y: 0 },
		transition: { duration: 0.5, delay: reduceMotion ? 0 : delay },
	});

	const themeImages = [
		'/websites/site-portfolio/light_theme_eng.webp',
		'/websites/site-portfolio/dark_theme_eng.webp',
	];

	const langImages = [
		'/websites/site-portfolio/light_theme_eng.webp',
		'/websites/site-portfolio/light_theme_ru.webp',
	];

	return (
		<main className="min-h-screen bg-canvas">
			{/* Header Section */}
			<header className="border-b border-line px-6 py-16 sm:px-10 sm:py-20">
				<div className="mx-auto max-w-5xl">
					<motion.div
						{...fadeUp(0)}
						className="flex items-center justify-between"
					>
						<p className="font-mono text-xs tracking-wide text-ink-faint">
							{PROJECT_DATA.path}
						</p>
						<Link
							href="/"
							className="font-mono text-xs text-ink-faint underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink transition-colors"
						>
							{text.backLabel}
						</Link>
					</motion.div>

					<motion.h1
						{...fadeUp(0.08)}
						className="mt-6 text-4xl font-bold tracking-tight text-ink sm:text-5xl"
					>
						{text.title}
					</motion.h1>

					<motion.div
						{...fadeUp(0.14)}
						className="mt-3 flex items-center gap-2.5"
					>
						<CategoryDot color={PROJECT_DATA.accent} />
						<span
							className="font-mono text-sm tracking-wide"
							style={{ color: PROJECT_DATA.accent }}
						>
							{text.category}
						</span>
					</motion.div>

					<motion.p
						{...fadeUp(0.2)}
						className="mt-8 max-w-2xl leading-relaxed text-ink-soft"
					>
						{text.description}
					</motion.p>

					<motion.div {...fadeUp(0.23)} className="mt-6 font-mono text-xs">
						<span className="text-ink-faint">GitHub: </span>
						<a
							href={PROJECT_DATA.github}
							target="_blank"
							rel="noopener noreferrer"
							className="text-ink-faint underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
						>
							{PROJECT_DATA.github.replace('https://', '')}
						</a>
					</motion.div>
					<motion.div {...fadeUp(0.23)} className="mt-1 font-mono text-xs">
						<span className="text-ink-faint">Try it: </span>
						<a
							href={PROJECT_DATA.url}
							target="_blank"
							rel="noopener noreferrer"
							className="text-ink-faint underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
						>
							{PROJECT_DATA.url.replace('https://', '')}
						</a>
					</motion.div>

					<motion.div {...fadeUp(0.26)}>
						<p className="mb-2 mt-10 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-faint">
							{text.stackLabel}
						</p>
						<div className="flex flex-wrap gap-1.5">
							{PROJECT_DATA.stack.map(tech => (
								<Tag key={tech}>{tech}</Tag>
							))}
						</div>
					</motion.div>
				</div>
			</header>

			{/* Features Section */}
			<div className="mx-auto max-w-5xl px-6 sm:px-10">
				<motion.h2
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					viewport={{ once: true }}
					className="mt-16 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-faint border-b border-line pb-4"
				>
					{text.featuresTitle}
				</motion.h2>

				<div className="divide-y divide-line">
					<FeatureBlock
						title={text.themeFeature.title}
						description={text.themeFeature.desc}
						images={themeImages}
						reduceMotion={reduceMotion}
					/>
					<FeatureBlock
						title={text.langFeature.title}
						description={text.langFeature.desc}
						images={langImages}
						reduceMotion={reduceMotion}
					/>
				</div>
			</div>

			{/* Footer */}
			<footer className="px-6 py-10 text-center font-mono text-xs text-ink-faint sm:px-10">
				© {new Date().getFullYear()} {text.name} — {text.footerBuiltWith}
			</footer>
		</main>
	);
}
