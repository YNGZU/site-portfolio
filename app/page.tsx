'use client';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { useEffect, useState } from 'react';

// ---------------------------------------------------------
// Types
// ---------------------------------------------------------

type Locale = 'en' | 'ru';

interface Project {
	id: string;
	stack: string[];
	date: Date;
	// Reserved for later, once search / sort / filtering is added.
	complexity?: 'Easy' | 'Medium' | 'Hard';
	completedAt?: Date;
}

interface Category {
	id: string;
	path: string;
	accent: string;
	projects: Project[];
}

// ---------------------------------------------------------
// Locale detection — mirrors the theme approach: defaults to
// 'en' on first render (server + client match, no hydration
// mismatch), then corrects itself after mount based on the
// visitor's browser/system language. No manual switch.
// ---------------------------------------------------------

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

// Russian has 3 plural forms (1 / 2-4 / 5+ with the 11-14 exception);
// English only has 2. This picks the right one for a given count.
function pluralize(
	n: number,
	locale: Locale,
	forms: { en: [string, string]; ru: [string, string, string] },
): string {
	if (locale === 'en') {
		return n === 1 ? forms.en[0] : forms.en[1];
	}
	const mod10 = n % 10;
	const mod100 = n % 100;
	if (mod10 === 1 && mod100 !== 11) return forms.ru[0];
	if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20))
		return forms.ru[1];
	return forms.ru[2];
}

function formatMonthYear(date: Date, locale: Locale): string {
	return new Intl.DateTimeFormat(locale === 'ru' ? 'ru-RU' : 'en-US', {
		month: 'long',
		year: 'numeric',
	}).format(date);
}

// ---------------------------------------------------------
// Placeholder content — swap in your own details.
// Structural data (ids, dates, stack, accent colors) lives
// here; translated copy lives in the dictionaries below,
// keyed by the same ids.
// ---------------------------------------------------------

const HANDLE = 'dinakvictor';

const HEADER_TEXT: Record<
	Locale,
	{
		name: string;
		role: string;
		about: string;
		stackLabel: string;
		footerBuiltWith: string;
	}
> = {
	en: {
		name: 'Dinak Victor',
		role: 'Full-Stack Developer',
		about:
			'Most of what I know, I learned by building something nobody asked for. This is where those projects live — sorted, dated, and occasionally still running in production somewhere.',
		stackLabel: 'Stack',
		footerBuiltWith: 'built with Next.js, Tailwind CSS & Framer Motion',
	},
	ru: {
		name: 'Динак Виктор',
		role: 'Full-Stack разработчик',
		about:
			'Большую часть того, что я знаю, я выучил, создавая то, что никто не просил. Здесь живут эти проекты — рассортированные, датированные и иногда всё ещё работающие где-то в проде.',
		stackLabel: 'Стек',
		footerBuiltWith: 'сделано на Next.js, Tailwind CSS и Framer Motion',
	},
};

const EMPTY_STATE_TEXT: Record<Locale, string> = {
	en: '// nothing indexed here yet',
	ru: '// пока ничего не проиндексировано',
};

const EMAIL = 'yngzuu@gmail.com';

const CONTACTS = [
	{ label: 'github.com/YNGZU', href: 'https://github.com/YNGZU' },
	{ label: 't.me/yngzuu', href: 'https://t.me/yngzuu' },
];

const STACK = [
	'TypeScript',
	'React',
	'Next.js',
	'Node.js',
	'Python',
	'PostgreSQL',
	'SQL',
	'Git',
	'JavaScript',
];

const UPDATED_AT = new Date(2026, 6, 1); // July 2026

const CATEGORIES: Category[] = [
	{
		id: 'websites',
		path: '/websites',
		accent: '#5FA8A0',
		projects: [
			{
				id: 'site-portfolio',
				stack: [
					'Next.js',
					'Node.js',
					'TypeScript',
					'TailwindCSS',
					'React',
					'Framer Motion',
				],
				date: new Date(2026, 6, 20),
			},
		],
	},
	{
		id: 'telegram-bots',
		path: '/telegram-bots',
		accent: '#D9A05B',
		projects: [],
	},
	{
		id: 'browser-extensions',
		path: '/browser-extensions',
		accent: '#C97B87',
		projects: [
			{
				id: 'quote-collector',
				stack: ['JavaScript'],
				date: new Date(2026, 7, 1),
			},
		],
	},
	{ id: 'games', path: '/games', accent: '#8B85C4', projects: [] },
	{ id: 'other', path: '/other', accent: '#9C9585', projects: [] },
];

const CATEGORY_TEXT: Record<
	Locale,
	Record<string, { label: string; description: string }>
> = {
	en: {
		websites: {
			label: 'Web-sites',
			description: 'Things that live in a browser.',
		},
		'telegram-bots': {
			label: 'Telegram Bots',
			description: 'Small scripts that talk back.',
		},
		'browser-extensions': {
			label: 'Browser Extensions',
			description: 'For convenience, mostly.',
		},
		games: { label: 'Games', description: 'Built to be fun first.' },
		other: {
			label: 'Other',
			description:
				"Desktop apps, mobile apps, game mods — whatever didn't fit above.",
		},
	},
	ru: {
		websites: { label: 'Сайты', description: 'Всё, что живёт в браузере.' },
		'telegram-bots': {
			label: 'Telegram-боты',
			description: 'Небольшие скрипты, которые отвечают.',
		},
		'browser-extensions': {
			label: 'Расширения для браузера',
			description: 'В основном для удобства.',
		},
		games: {
			label: 'Игры',
			description: 'Сделано в первую очередь ради веселья.',
		},
		other: {
			label: 'Другое',
			description:
				'Десктоп-приложения, мобильные приложения, моды для игр — всё, что не подошло выше.',
		},
	},
};

const PROJECT_TEXT: Record<
	Locale,
	Record<string, { title: string; description: string }>
> = {
	en: {
		'site-portfolio': {
			title: 'Site Portfolio',
			description: 'A website that contains all of my projects.',
		},
		'quote-collector': {
			title: 'Quote Collector',
			description:
				'An extension that allows you to create your own library of quotes.',
		},
	},
	ru: {
		'site-portfolio': {
			title: 'Сайт Портфолио',
			description: 'Сайт, где собраны все мои проекты.',
		},
		'quote-collector': {
			title: 'Коллекционер цитат',
			description:
				'Расширение, которое позволяет создать свою библиотеку цитат.',
		},
	},
};

function buildStatus(
	locale: Locale,
	projectCount: number,
	categoryCount: number,
	toolCount: number,
): string {
	const dateStr = formatMonthYear(UPDATED_AT, locale);

	if (locale === 'ru') {
		return `Проектов: ${projectCount} · категорий: ${categoryCount} · инструментов: ${toolCount} · обновлено: ${dateStr}`;
	}

	const projectWord = pluralize(projectCount, locale, {
		en: ['project', 'projects'],
		ru: ['', '', ''],
	});
	const categoryWord = pluralize(categoryCount, locale, {
		en: ['category', 'categories'],
		ru: ['', '', ''],
	});
	const toolWord = pluralize(toolCount, locale, {
		en: ['tool', 'tools'],
		ru: ['', '', ''],
	});
	return `${projectCount} ${projectWord} indexed · ${categoryCount} ${categoryWord} · ${toolCount} ${toolWord} · updated ${dateStr}`;
}

// ---------------------------------------------------------
// Small shared pieces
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

function CopyableEmail({ email }: { email: string }) {
	const [copied, setCopied] = useState(false);

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(email);
			setCopied(true);
			setTimeout(() => setCopied(false), 1800);
		} catch {
			// Clipboard API unavailable — fail silently
		}
	};

	return (
		<button
			type="button"
			onClick={handleCopy}
			className="relative cursor-pointer text-ink-faint underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
		>
			{email}
			<AnimatePresence>
				{copied && (
					<motion.span
						initial={{ opacity: 0, y: 4 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -4 }}
						transition={{ duration: 0.15 }}
						className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded border border-line bg-surface px-2 py-1 font-mono text-[10px] text-ink"
					>
						Copied!
					</motion.span>
				)}
			</AnimatePresence>
		</button>
	);
}

// ---------------------------------------------------------
// Project card
// ---------------------------------------------------------

function ProjectCard({
	project,
	accent,
	index,
	reduceMotion,
	locale,
	categoryPath,
}: {
	project: Project;
	accent: string;
	index: number;
	reduceMotion: boolean;
	locale: Locale;
	categoryPath: string;
}) {
	const text = PROJECT_TEXT[locale][project.id];

	return (
		<Link href={`${categoryPath}/${project.id}`} className="block">
			<motion.div
				initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, margin: '-60px' }}
				transition={{ duration: 0.4, delay: reduceMotion ? 0 : index * 0.06 }}
				whileHover={reduceMotion ? undefined : { y: -4 }}
				style={{ '--accent': accent } as CSSProperties}
				className="cursor-pointer rounded-lg border border-line bg-surface p-5 transition-colors hover:border-[var(--accent)]"
			>
				<div className="flex items-start justify-between gap-3">
					<h3 className="font-semibold text-ink">{text.title}</h3>
					<CategoryDot color={accent} />
				</div>
				<p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
					{text.description}
				</p>
				<div className="mt-4 flex flex-wrap gap-1.5">
					{project.stack.map(tech => (
						<Tag key={tech}>{tech}</Tag>
					))}
				</div>
				<div className="mt-4 font-mono text-[11px] tracking-wide text-ink-faint">
					{formatMonthYear(project.date, locale)}
				</div>
			</motion.div>
		</Link>
	);
}
// ---------------------------------------------------------
// Empty state
// ---------------------------------------------------------

function EmptyState({ locale }: { locale: Locale }) {
	return (
		<div className="rounded-lg border border-dashed border-line px-6 py-10 text-center font-mono text-sm text-ink-faint">
			{EMPTY_STATE_TEXT[locale]}
		</div>
	);
}

// ---------------------------------------------------------
// Category section
// ---------------------------------------------------------

function CategorySection({
	category,
	reduceMotion,
	locale,
}: {
	category: Category;
	reduceMotion: boolean;
	locale: Locale;
}) {
	const count = category.projects.length;
	const text = CATEGORY_TEXT[locale][category.id];
	const entryWord = pluralize(count, locale, {
		en: ['entry', 'entries'],
		ru: ['запись', 'записи', 'записей'],
	});

	return (
		<motion.section
			initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: '-100px' }}
			transition={{ duration: 0.5 }}
			className="py-10"
		>
			<div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line pb-3">
				<div className="flex items-baseline gap-2.5">
					<CategoryDot color={category.accent} />
					<span
						className="font-mono text-sm tracking-wide"
						style={{ color: category.accent }}
					>
						{category.path}
					</span>
					<h2 className="text-lg font-semibold text-ink">{text.label}</h2>
				</div>
				<span className="font-mono text-xs text-ink-faint">
					{count} {entryWord}
				</span>
			</div>
			<p className="mb-6 mt-2 text-sm text-ink-faint">{text.description}</p>

			{count > 0 ? (
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{category.projects.map((project, i) => (
						<ProjectCard
							key={project.id}
							project={project}
							accent={category.accent}
							index={i}
							reduceMotion={reduceMotion}
							locale={locale}
							categoryPath={category.path}
						/>
					))}
				</div>
			) : (
				<EmptyState locale={locale} />
			)}
		</motion.section>
	);
}

// ---------------------------------------------------------
// Header
// ---------------------------------------------------------

function Header({
	status,
	reduceMotion,
	locale,
}: {
	status: string;
	reduceMotion: boolean;
	locale: Locale;
}) {
	const text = HEADER_TEXT[locale];

	const fadeUp = (delay: number) => ({
		initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 },
		animate: { opacity: 1, y: 0 },
		transition: { duration: 0.5, delay: reduceMotion ? 0 : delay },
	});

	return (
		<header className="border-b border-line px-6 py-16 sm:px-10 sm:py-20">
			<div className="mx-auto max-w-5xl">
				<motion.p
					{...fadeUp(0)}
					className="font-mono text-xs tracking-wide text-ink-faint"
				>
					~/{HANDLE}/portfolio
				</motion.p>

				<motion.h1
					{...fadeUp(0.08)}
					className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl"
				>
					{text.name}
				</motion.h1>

				<motion.p
					{...fadeUp(0.14)}
					className="mt-1.5 font-mono text-sm tracking-wide text-ink-faint"
				>
					{text.role}
				</motion.p>

				<motion.p
					{...fadeUp(0.2)}
					className="mt-6 max-w-xl leading-relaxed text-ink-soft"
				>
					{text.about}
				</motion.p>

				<motion.div
					{...fadeUp(0.26)}
					className="mt-6 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs"
				>
					<CopyableEmail email={EMAIL} />
					{CONTACTS.map(c => (
						<a
							target="_blank"
							key={c.label}
							href={c.href}
							className="text-ink-faint underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
						>
							{c.label}
						</a>
					))}
				</motion.div>

				<motion.div {...fadeUp(0.32)}>
					<p className="mb-2 mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-faint">
						{text.stackLabel}
					</p>
					<div className="flex flex-wrap gap-1.5">
						{STACK.map(tech => (
							<Tag key={tech}>{tech}</Tag>
						))}
					</div>
				</motion.div>

				<motion.p
					{...fadeUp(0.38)}
					className="mt-8 font-mono text-xs text-ink-faint"
				>
					{status}
				</motion.p>

				<motion.div
					{...fadeUp(0.44)}
					className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5"
				>
					{CATEGORIES.map(cat => (
						<span
							key={cat.id}
							className="flex items-center gap-1.5 font-mono text-[11px] text-ink-faint"
						>
							<CategoryDot color={cat.accent} />
							{CATEGORY_TEXT[locale][cat.id].label}
						</span>
					))}
				</motion.div>
			</div>
		</header>
	);
}

// ---------------------------------------------------------
// Page
// ---------------------------------------------------------

export default function Portfolio() {
	const reduceMotion = Boolean(useReducedMotion());
	const locale = useLocale();
	const text = HEADER_TEXT[locale];

	const totalProjects = CATEGORIES.reduce(
		(sum, cat) => sum + cat.projects.length,
		0,
	);
	const status = buildStatus(
		locale,
		totalProjects,
		CATEGORIES.length,
		STACK.length,
	);

	return (
		<main className="min-h-screen bg-canvas">
			<Header status={status} reduceMotion={reduceMotion} locale={locale} />

			<div className="mx-auto max-w-5xl divide-y divide-line px-6 sm:px-10">
				{CATEGORIES.map(category => (
					<CategorySection
						key={category.id}
						category={category}
						reduceMotion={reduceMotion}
						locale={locale}
					/>
				))}
			</div>

			<footer className="px-6 py-10 text-center font-mono text-xs text-ink-faint sm:px-10">
				© {new Date().getFullYear()} {text.name} — {text.footerBuiltWith}
			</footer>
		</main>
	);
}
