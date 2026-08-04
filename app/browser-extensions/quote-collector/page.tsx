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
	id: 'quote-collector',
	path: '/browser-extensions/quote-collector',
	accent: '#C97B87',
	stack: ['JavaScript'],
	date: new Date(2026, 7, 1),
	url: 'another time',
	github: 'https://github.com/YNGZU/quote-collector',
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
		saveFeature: {
			title: string;
			desc: string;
		};
		menuFeature: {
			title: string;
			desc: string;
		};
		libraryFeature: {
			title: string;
			desc: string;
		};
		searchFeature: {
			title: string;
			desc: string;
		};
		exportFeature: {
			title: string;
			desc: string;
		};
		footerBuiltWith: string;
		name: string;
	}
> = {
	en: {
		title: 'Quote Collector',
		category: 'Browser Extensions',
		description:
			'Quote Collector helps you capture and organize meaningful quotes and text snippets from any website with ease. Whether you’re researching, writing, collecting inspiration, or just saving memorable lines, Quote Collector keeps your quotes structured and accessible.',
		stackLabel: 'Stack',
		backLabel: '← Back to Home',
		featuresTitle: 'Features & Capabilities',
		saveFeature: {
			title: 'Save quotes with context',
			desc: 'Capture selected text and instantly add a short note and custom tags to keep everything organized.',
		},
		menuFeature: {
			title: 'Quick access via context menu',
			desc: 'Right click any selection to save it without interrupting your reading flow.',
		},
		libraryFeature: {
			title: 'Manage your library',
			desc: 'View all saved quotes in one place, delete outdated entries, and stay on top of your collection.',
		},
		searchFeature: {
			title: 'Smart search by tags',
			desc: 'Find quotes fast using tags—perfect for research, writing, or personal reference.',
		},
		exportFeature: {
			title: 'Flexible export options',
			desc: 'Export your entire library to JSON, TXT, or DOCX so you can back up or share your notes wherever you need.',
		},
		footerBuiltWith: 'built with Next.js, Tailwind CSS & Framer Motion',
		name: 'Dinak Victor',
	},
	ru: {
		title: 'Коллекционер цитат',
		category: 'Расширения для браузера',
		description:
			'Коллекционер цитат поможет вам с легкостью собирать и систематизировать значимые цитаты и фрагменты текста с любого веб-сайта. Независимо от того, занимаетесь ли вы исследованиями, пишете, вдохновляетесь или просто сохраняете памятные строки, Quote Collector обеспечивает структурированность и доступность ваших цитат.',
		stackLabel: 'Стек',
		backLabel: '← На главную',
		featuresTitle: 'Функции и возможности',
		saveFeature: {
			title: 'Сохраняйте цитаты с учетом контекста',
			desc: 'Захватите выделенный текст и мгновенно добавьте короткую заметку и пользовательские теги, чтобы все было упорядочено.',
		},
		menuFeature: {
			title: 'Быстрый доступ через контекстное меню',
			desc: 'Щелкните правой кнопкой мыши на любом выделении, чтобы сохранить его, не прерывая чтения.',
		},
		libraryFeature: {
			title: 'Управляйте своей библиотекой',
			desc: 'Просматривайте все сохраненные цитаты в одном месте, удаляйте устаревшие записи и следите за обновлениями своей коллекции.',
		},
		searchFeature: {
			title: 'Умный поиск по тегам',
			desc: 'Быстрый поиск цитат с помощью тегов — идеально подходит для исследований, написания статей или личных ссылок.',
		},
		exportFeature: {
			title: 'Гибкие возможности экспорта',
			desc: 'Экспортируйте всю вашу библиотеку в формат JSON, TXT или DOCX, чтобы вы могли создавать резервные копии своих заметок или делиться ими там, где вам нужно.',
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

	const saveImages = [
		'/browser-extensions/quote-collector/save_button.webp',
		'/browser-extensions/quote-collector/save_form.webp',
	];

	const menuImages = ['/browser-extensions/quote-collector/menu.webp'];
	const libraryImages = ['/browser-extensions/quote-collector/library.webp'];
	const searchImages = [
		'/browser-extensions/quote-collector/search_line.webp',
		'/browser-extensions/quote-collector/search_tags.webp',
	];
	const exportImages = ['/browser-extensions/quote-collector/export.webp'];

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
							href="#"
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
						title={text.saveFeature.title}
						description={text.saveFeature.desc}
						images={saveImages}
						reduceMotion={reduceMotion}
					/>
					<FeatureBlock
						title={text.menuFeature.title}
						description={text.menuFeature.desc}
						images={menuImages}
						reduceMotion={reduceMotion}
					/>
					<FeatureBlock
						title={text.libraryFeature.title}
						description={text.libraryFeature.desc}
						images={libraryImages}
						reduceMotion={reduceMotion}
					/>
					<FeatureBlock
						title={text.searchFeature.title}
						description={text.searchFeature.desc}
						images={searchImages}
						reduceMotion={reduceMotion}
					/>
					<FeatureBlock
						title={text.exportFeature.title}
						description={text.exportFeature.desc}
						images={exportImages}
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
