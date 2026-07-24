import { motion, useReducedMotion } from 'framer-motion';
import type { CSSProperties, ReactNode } from 'react';

// ---------------------------------------------------------
// Types
// ---------------------------------------------------------

interface Project {
	id: string;
	title: string;
	description: string;
	stack: string[];
	date: string;
	// Reserved for later, once search / sort / filtering is added.
	complexity?: 'Easy' | 'Medium' | 'Hard';
	completedAt?: string;
}

interface Category {
	id: string;
	path: string;
	label: string;
	description: string;
	accent: string;
	projects: Project[];
}

// ---------------------------------------------------------
// Placeholder content — swap in your own details
// ---------------------------------------------------------

const NAME = 'Dinak Victor';
const HANDLE = 'dinakvictor';
const ROLE = 'Full-Stack Developer';
const ABOUT =
	'Most of what I know, I learned by building something nobody asked for. This is where those projects live — sorted, dated, and occasionally still running in production somewhere.';

const CONTACTS = [
	{ label: 'yngzuu@gmail.com', href: 'mailto:yngzuu@gmail.com' },
	{ label: 'github.com/YNGZU', href: 'https://github.com/YNGZU' },
	{ label: 't.me/yngzuu', href: 'https://t.me/yngzuu' },
	{
		label: 'linkedin.com/in/alexvolkov',
		href: 'https://linkedin.com/in/alexvolkov',
	},
];

const STACK = [
	'TypeScript',
	'React',
	'Next.js',
	'SQL',
	'Python',
	'PostgreSQL',
	'C#',
	'Git',
];

const CATEGORIES: Category[] = [
	{
		id: 'websites',
		path: '/websites',
		label: 'Web-sites',
		description: 'Things that live in a browser.',
		accent: '#5FA8A0',
		projects: [
			{
				id: 'orbit-tracker',
				title: 'Orbit Tracker',
				description:
					'Real-time 3D visualization of the ISS and satellites in orbit.',
				stack: ['Next.js', 'Three.js', 'TypeScript', 'Tailwind'],
				date: 'May 2026',
			},
		],
	},
	{
		id: 'telegram-bots',
		path: '/telegram-bots',
		label: 'Telegram Bots',
		description: 'Small scripts that talk back.',
		accent: '#D9A05B',
		projects: [],
	},
	{
		id: 'mobile-apps',
		path: '/mobile-apps',
		label: 'Mobile Apps',
		description: 'For phones, mostly.',
		accent: '#C97B87',
		projects: [],
	},
	{
		id: 'games',
		path: '/games',
		label: 'Games',
		description: 'Built to be fun first.',
		accent: '#8B85C4',
		projects: [],
	},
	{
		id: 'other',
		path: '/other',
		label: 'Other',
		description:
			"Desktop apps, browser extensions, game mods — whatever didn't fit above.",
		accent: '#9C9585',
		projects: [],
	},
];

// ---------------------------------------------------------
// Small shared pieces
// ---------------------------------------------------------

function Tag({ children }: { children: ReactNode }) {
	return (
		<span className="rounded border border-[#33302A] bg-[#1D1B17] px-2 py-1 font-mono text-[11px] tracking-wide text-[#B7B0A0]">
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
// Project card
// ---------------------------------------------------------

function ProjectCard({
	project,
	accent,
	index,
	reduceMotion,
}: {
	project: Project;
	accent: string;
	index: number;
	reduceMotion: boolean;
}) {
	return (
		<motion.div
			initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: '-60px' }}
			transition={{ duration: 0.4, delay: reduceMotion ? 0 : index * 0.06 }}
			whileHover={reduceMotion ? undefined : { y: -4 }}
			style={{ '--accent': accent } as CSSProperties}
			className="cursor-pointer rounded-lg border border-[#2A2822] bg-[#1D1B17] p-5 transition-colors hover:border-[var(--accent)]"
		>
			<div className="flex items-start justify-between gap-3">
				<h3 className="font-semibold text-[#EDE9E0]">{project.title}</h3>
				<CategoryDot color={accent} />
			</div>
			<p className="mt-1.5 text-sm leading-relaxed text-[#B7B0A0]">
				{project.description}
			</p>
			<div className="mt-4 flex flex-wrap gap-1.5">
				{project.stack.map(tech => (
					<Tag key={tech}>{tech}</Tag>
				))}
			</div>
			<div className="mt-4 font-mono text-[11px] tracking-wide text-[#8B8478]">
				{project.date}
			</div>
		</motion.div>
	);
}

// ---------------------------------------------------------
// Empty state
// ---------------------------------------------------------

function EmptyState() {
	return (
		<div className="rounded-lg border border-dashed border-[#2A2822] px-6 py-10 text-center font-mono text-sm text-[#8B8478]">
			{'// nothing indexed here yet'}
		</div>
	);
}

// ---------------------------------------------------------
// Category section
// ---------------------------------------------------------

function CategorySection({
	category,
	reduceMotion,
}: {
	category: Category;
	reduceMotion: boolean;
}) {
	const count = category.projects.length;

	return (
		<motion.section
			initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: '-100px' }}
			transition={{ duration: 0.5 }}
			className="py-10"
		>
			<div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[#2A2822] pb-3">
				<div className="flex items-baseline gap-2.5">
					<CategoryDot color={category.accent} />
					<span
						className="font-mono text-sm tracking-wide"
						style={{ color: category.accent }}
					>
						{category.path}
					</span>
					<h2 className="text-lg font-semibold text-[#EDE9E0]">
						{category.label}
					</h2>
				</div>
				<span className="font-mono text-xs text-[#8B8478]">
					{count} {count === 1 ? 'entry' : 'entries'}
				</span>
			</div>
			<p className="mb-6 mt-2 text-sm text-[#8B8478]">{category.description}</p>

			{count > 0 ? (
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{category.projects.map((project, i) => (
						<ProjectCard
							key={project.id}
							project={project}
							accent={category.accent}
							index={i}
							reduceMotion={reduceMotion}
						/>
					))}
				</div>
			) : (
				<EmptyState />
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
}: {
	status: string;
	reduceMotion: boolean;
}) {
	const fadeUp = (delay: number) => ({
		initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 },
		animate: { opacity: 1, y: 0 },
		transition: { duration: 0.5, delay: reduceMotion ? 0 : delay },
	});

	return (
		<header className="border-b border-[#2A2822] px-6 py-16 sm:px-10 sm:py-20">
			<div className="mx-auto max-w-5xl">
				<motion.p
					{...fadeUp(0)}
					className="font-mono text-xs tracking-wide text-[#8B8478]"
				>
					~/{HANDLE}/portfolio
				</motion.p>

				<motion.h1
					{...fadeUp(0.08)}
					className="mt-4 text-4xl font-bold tracking-tight text-[#EDE9E0] sm:text-5xl"
				>
					{NAME}
				</motion.h1>

				<motion.p
					{...fadeUp(0.14)}
					className="mt-1.5 font-mono text-sm tracking-wide text-[#8B8478]"
				>
					{ROLE}
				</motion.p>

				<motion.p
					{...fadeUp(0.2)}
					className="mt-6 max-w-xl leading-relaxed text-[#B7B0A0]"
				>
					{ABOUT}
				</motion.p>

				<motion.div
					{...fadeUp(0.26)}
					className="mt-6 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs"
				>
					{CONTACTS.map(c => (
						<a
							key={c.label}
							href={c.href}
							className="text-[#8B8478] underline decoration-[#33302A] underline-offset-4 transition-colors hover:text-[#EDE9E0] hover:decoration-[#EDE9E0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EDE9E0]"
						>
							{c.label}
						</a>
					))}
				</motion.div>

				<motion.div {...fadeUp(0.32)}>
					<p className="mb-2 mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B8478]">
						Stack
					</p>
					<div className="flex flex-wrap gap-1.5">
						{STACK.map(tech => (
							<Tag key={tech}>{tech}</Tag>
						))}
					</div>
				</motion.div>

				<motion.p
					{...fadeUp(0.38)}
					className="mt-8 font-mono text-xs text-[#8B8478]"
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
							className="flex items-center gap-1.5 font-mono text-[11px] text-[#8B8478]"
						>
							<CategoryDot color={cat.accent} />
							{cat.label}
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
	const totalProjects = CATEGORIES.reduce(
		(sum, cat) => sum + cat.projects.length,
		0,
	);
	const status = `${totalProjects} project${totalProjects === 1 ? '' : 's'} indexed · ${CATEGORIES.length} categories · ${STACK.length} tools · updated Jul 2026`;

	return (
		<main className="min-h-screen bg-[#161512]">
			<Header status={status} reduceMotion={reduceMotion} />

			<div className="mx-auto max-w-5xl divide-y divide-[#2A2822] px-6 sm:px-10">
				{CATEGORIES.map(category => (
					<CategorySection
						key={category.id}
						category={category}
						reduceMotion={reduceMotion}
					/>
				))}
			</div>

			<footer className="px-6 py-10 text-center font-mono text-xs text-[#8B8478] sm:px-10">
				© {new Date().getFullYear()} {NAME} — built with Next.js, Tailwind CSS &
				Framer Motion
			</footer>
		</main>
	);
}
