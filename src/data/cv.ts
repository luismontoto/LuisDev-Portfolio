export interface Experience {
	company: string;
	role: string;
	period: string;
	highlights: string[];
	technologies: string[];
}

export interface Education {
	institution: string;
	degree: string;
	period: string;
	description?: string;
}

export interface Skill {
	category: string;
	items: string[];
}

export interface CVData {
	name: string;
	title: string;
	summary: string;
	location: string;
	email: string;
	phone: string;
	website: string;
	github: string;
	linkedin: string;
	experience: Experience[];
	education: Education[];
	skills: Skill[];
	languages: { name: string; level: string }[];
}

export const cv: CVData = {
	name: 'Luis Alfonso Montoto García',
	title: 'Full-Stack Developer',
	summary:
		'Full-stack developer (React, Node.js, TypeScript) with a client website in production and a real-time app delivered during a TDD-focused internship. Previously a 3D animator on international film and TV productions (Disney, Bwater), where I built pipeline tools for Blender. I work with coding agents under a test-gated, human-reviewed workflow.',
	location: 'Sevilla, Spain',
	email: 'luisirk.montoto@gmail.com',
	phone: '(34) 660 74 23 87',
	website: 'https://luismontoto.dev',
	github: 'https://github.com/luismontoto',
	linkedin: 'https://linkedin.com/in/luis-montoto',
	experience: [
		{
			company: 'Lean Mind (Remote, Canarias)',
			role: 'Software Development Intern',
			period: 'March 2026 – July 2026',
			highlights: [
				'Contributed to a live product (JavaScript, TypeScript, Java, MySQL) with strict TDD: unit tests before implementation, test doubles (stubs, spies, mocks) to isolate business logic.',
				'Built a real-time Pomodoro app (Node.js, Express, Socket.io): server-side timer state synced over WebSockets, browser notifications and Web Audio alerts.',
				'Remote team practices: code review, pair programming and TDD katas (Shopping Cart, Password Validator, Mars Rover).',
			],
			technologies: ['JavaScript', 'TypeScript', 'Java', 'MySQL', 'Node.js', 'Express', 'Socket.io'],
		},
		{
			company: 'Bwater, Canarias',
			role: '3D Animator — "Kayara" & "Klinkus"',
			period: '2021 – 2024',
			highlights: [
				'3D animation in a multicultural team for the feature film "Kayara" and the Italian series "Klinkus".',
				'Developed custom Blender tools and scripts to streamline animation and studio workflows.',
			],
			technologies: ['Blender', 'Python'],
		},
		{
			company: 'Atlantis Animation, Canarias',
			role: '3D Animator — "Miraculous Ladybug" (Disney)',
			period: '2020 – 2021',
			highlights: [
				'Animated for the Disney Channel series "Miraculous Ladybug" in an international, multidisciplinary team.',
			],
			technologies: [],
		},
		{
			company: 'Informed Plus, Rotterdam (Netherlands)',
			role: '3D Animator & Client Coordinator',
			period: '2020 – 2021',
			highlights: [
				'Client-facing coordinator for healthcare and pharma animation projects: feedback, timelines and delivery.',
			],
			technologies: [],
		},
	],
	education: [
		{
			institution: 'Ilerna, Sevilla',
			degree: 'FP Grado Superior — Web Development',
			period: '2024 – 2026',
		},
		{
			institution: 'Animation Mentor, USA (Online)',
			degree: '3D Animation Specialization',
			period: '2020 – 2022',
		},
		{
			institution: 'EUSA, Sevilla',
			degree: 'FP Grado Superior — 2D/3D Animation & Interactive Environments',
			period: '2018 – 2020',
		},
		{
			institution: 'Universidad de Sevilla',
			degree: 'Industrial Design Engineering (incomplete)',
			period: '2012 – 2018',
		},
	],
	skills: [
		{
			category: 'Core',
			items: [
				'TypeScript',
				'JavaScript',
				'React',
				'Astro',
				'Node.js',
				'Express',
				'SQL (MySQL, PostgreSQL)',
				'HTML',
				'CSS',
				'Tailwind CSS',
			],
		},
		{
			category: 'Working knowledge',
			items: ['Java', 'C++', 'C#', 'Python', 'Vue', 'Svelte', 'MongoDB'],
		},
		{
			category: 'Testing',
			items: ['TDD', 'Vitest', 'Testing Library', 'Test doubles (stubs, spies, mocks)'],
		},
		{
			category: 'Tools & Deployment',
			items: ['Git', 'Docker', 'Linux', 'CI/CD', 'Vercel', 'Supabase'],
		},
		{
			category: 'AI & Agent Workflows',
			items: [
				'Custom OpenCode agents (role separation, least privilege)',
				'Test-gated verification of generated code',
				'Spec & context writing (AGENTS.md)',
			],
		},
	],
	languages: [
		{ name: 'Spanish', level: 'Native' },
		{ name: 'English', level: 'Fluent' },
	],
};
