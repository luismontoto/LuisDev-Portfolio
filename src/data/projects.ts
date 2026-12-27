export interface Project {
	id: string;
	title: string;
	description: string;
	tags: string[];
	architecture?: string[];
	status: 'Live' | 'In Progress' | 'Planned';
	link?: string;
	repo?: string;
	workflow?: string;
	cvLine?: string;
	year: number;
}

export const projects: Project[] = [
	{
		id: 'almuerzos-app',
		title: 'Almuerzos',
		description:
			'Web app for rating lunches among friends. Built with React, Vite, and TypeScript, backed by Supabase for authentication and data storage. Users can log meals, rate them, and share their dining experiences with friends.',
		tags: ['React', 'Vite', 'TypeScript', 'Supabase'],
		status: 'Live',
		repo: 'https://github.com/luismontoto/almuerzos-app',
		cvLine:
			'Full-stack app for rating lunches among friends: authentication and data on Supabase, React + TypeScript frontend.',
		year: 2026,
	},
	{
		id: 'oddsmith',
		title: 'OddSmith',
		description:
			'Expected-value calculator for chained d6 rolls (hit → wound → save → damage → FNP). Built with Test-Driven Development: domain logic in pure TypeScript, React UI with state-derived results, and controlled components. The result is computed on every render from state — no second copy to keep in sync.',
		tags: ['TypeScript', 'React', 'Vite', 'Vitest', 'TDD'],
		architecture: [
			'Domain layer: resolveSequence chains steps, resolveAttack joins pre- and post-damage phases',
			'stepProbability exposed as a domain function, reused by both UI and domain',
			'Attack/defence step split mirroring game rules (hit, wound, save, optional FNP)',
			'Controlled components: StepRow and StepList store no state, result is derived from attacks and steps',
		],
		status: 'Live',
		link: 'https://oddsmith-seven.vercel.app/',
		repo: 'https://github.com/luismontoto/OddSmith',
		workflow: 'https://github.com/luismontoto/OddSmith#development-workflow',
		cvLine:
			'Expected-value calculator for chained dice rolls. Framework-free TypeScript domain developed with TDD; built with a three-agent workflow (least privilege, test-gated verification).',
		year: 2026,
	},
	{
		id: 'psychology-website',
		title: 'Website for Psychology Practice',
		description:
			'Custom website for a psychology practice (Ester Benjumea), built with React + Vite and TypeScript. Features include service presentation (individual therapy, couples therapy, online therapy, personal growth), contact form with WhatsApp integration, Doctoralia booking link, and a design focused on accessibility and approachability. Deployed on Vercel.',
		tags: ['React', 'Vite', 'TypeScript', 'CSS Modules', 'Client Project'],
		status: 'Live',
		link: 'https://web-ester-tau.vercel.app/',
		repo: 'https://github.com/luismontoto/WebEster',
		cvLine:
			'Client website in production: service presentation, WhatsApp contact form and Doctoralia booking, with an accessibility-focused design.',
		year: 2026,
	},
	{
		id: 'wh40k-analyzer',
		title: 'WH40k Tournament Analyzer',
		description:
			'Web application for analyzing Warhammer 40k competitive meta using tournament data from Best Coast Pairing. Evaluates army performance, win rates by mission type, and list composition analytics.',
		tags: ['Data Analysis', 'Web App', 'Competitive Gaming', 'Statistics'],
		architecture: [
			'Data ingestion from Best Coast Pairing (win/loss, points, missions, opponents, list composition)',
			'Mission-based role classification: Take and Hold, Purge the Foe, Disruption, Reconnaissance, Priority Assets',
			'Statistical analysis engine for win rates, consistency metrics, and mission-specific performance',
			'Aggregation pipeline for multi-mission tournament data',
			'Adaptive meta-game tracking across balance patches',
		],
		status: 'In Progress',
		cvLine:
			'Ingestion of tournament data from Best Coast Pairing and statistical analysis of the competitive meta: win rates by mission, list composition.',
		year: 2026,
	},
	{
		id: 'luisdev-portfolio',
		title: 'LuisDev Portfolio',
		description:
			'Designed and deployed a personal portfolio site to showcase projects, skills, and background, optimized for performance.',
		tags: ['Astro', 'Tailwind CSS', 'TypeScript', 'Portfolio'],
		status: 'Live',
		repo: 'https://github.com/luismontoto/LuisDev-Portfolio',
		year: 2026,
	},
];

export function getProjectById(id: string): Project | undefined {
	return projects.find((p) => p.id === id);
}

export function getProjectsByStatus(status: Project['status']): Project[] {
	return projects.filter((p) => p.status === status);
}
