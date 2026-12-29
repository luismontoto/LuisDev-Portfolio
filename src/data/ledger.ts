// GENERADO por scripts/sync-ledger.mjs — no editar a mano.
// Fuente de verdad: ~/Projects/career-ledger/data/*.json · Regenerar: npm run sync:ledger

export interface Goal {
	id: string;
	title: string;
	target_role: string;
	deadline: string;
	status: string;
	why: string;
}

export interface Step {
	id: string;
	goal_id: string;
	week: number;
	title: string;
	status: string;
}

export interface Achievement {
	id: string;
	title: string;
	date: string;
	kind: string;
	description: string;
	skills: string[];
	impact: string;
	evidence: string[];
	status: string;
}

export interface Evidence {
	id: string;
	type: string;
	url: string;
	label: string;
	verification_level: string;
	date: string;
}

export interface LedgerSkill {
	id: string;
	name: string;
	category: string;
	level: number;
	target: number;
	evidence: string[];
}

export interface LogEntry {
	week: number;
	date: string;
	hours: number;
	applications: number;
	interviews: number;
	notes: string;
	achievements: string[];
}

export const goals: Goal[] = [
	{
		"id": "g1",
		"title": "Primer empleo por cuenta ajena dev/IA",
		"target_role": "Junior Full-stack / AI Engineer (remoto global o España)",
		"deadline": "2027-03-31",
		"status": "active",
		"why": "Entrar al sector con diferenciación IA; el título AI Engineer llega después."
	},
	{
		"id": "g2",
		"title": "Dominar AI engineering aplicado",
		"target_role": "AI Engineer",
		"deadline": "2027-03-31",
		"status": "active",
		"why": "Python, LLM APIs, RAG, evals, agentes, MCP, producción. El ledger app es el capstone que lo integra."
	}
];

export const steps: Step[] = [
	{
		"id": "s1",
		"goal_id": "g1",
		"week": 1,
		"title": "Posicionamiento + lead Lean Mind + publicar artículo agentes",
		"status": "doing"
	},
	{
		"id": "s2",
		"goal_id": "g2",
		"week": 1,
		"title": "Python fast-track (uv/pytest/FastAPI) + primera llamada a API LLM",
		"status": "todo"
	},
	{
		"id": "s3",
		"goal_id": "g2",
		"week": 1,
		"title": "Ledger A+B: datos en repo + render Astro + export JSON Resume/MD",
		"status": "done"
	},
	{
		"id": "s4",
		"goal_id": "g2",
		"week": 2,
		"title": "APIs LLM: structured output, tool calling, streaming, coste",
		"status": "todo"
	},
	{
		"id": "s5",
		"goal_id": "g2",
		"week": 3,
		"title": "Proyecto 1: extractor documentos a JSON + 50 tests",
		"status": "doing"
	},
	{
		"id": "s6",
		"goal_id": "g2",
		"week": 4,
		"title": "RAG: embeddings, chunking, pgvector/Supabase, retrieval recall",
		"status": "todo"
	},
	{
		"id": "s7",
		"goal_id": "g2",
		"week": 5,
		"title": "Proyecto 2: asistente RAG con citas (corpus: evidencia del ledger)",
		"status": "todo"
	},
	{
		"id": "s8",
		"goal_id": "g2",
		"week": 6,
		"title": "Evals: set 50-100, scoring, informe antes/después + post",
		"status": "todo"
	},
	{
		"id": "s9",
		"goal_id": "g2",
		"week": 7,
		"title": "Agente acotado que adapta CV/carta a una oferta (tool calling sobre ledger)",
		"status": "todo"
	},
	{
		"id": "s10",
		"goal_id": "g2",
		"week": 8,
		"title": "Servidor MCP propio que expone el ledger (get_evidence, tailor_resume, log_achievement)",
		"status": "todo"
	},
	{
		"id": "s11",
		"goal_id": "g2",
		"week": 9,
		"title": "Producción: FastAPI+Docker+Langfuse+evals en CI; capstone ledger integrado",
		"status": "todo"
	},
	{
		"id": "s12",
		"goal_id": "g1",
		"week": 10,
		"title": "Escaparate: 3 proyectos desplegados, READMEs con métricas, demo 2min",
		"status": "todo"
	},
	{
		"id": "s13",
		"goal_id": "g1",
		"week": 11,
		"title": "Búsqueda: 10-15 aplicaciones/semana con evidencia; Lean Mind; networking",
		"status": "todo"
	},
	{
		"id": "s14",
		"goal_id": "g1",
		"week": 12,
		"title": "Entrevistas: system design LLM + katas TDD; relato; revisión",
		"status": "todo"
	}
];

export const achievements: Achievement[] = [
	{
		"id": "a1",
		"title": "Artículo 'How I work with coding agents' publicado",
		"date": "2026-12-26",
		"kind": "post",
		"description": "Método de 3 agentes con mínimo privilegio, TDD como gate, 3 verificaciones independientes (tests/lint/tipos). Artefactos públicos versionados.",
		"skills": [
			"AI agents",
			"TDD",
			"Technical writing"
		],
		"impact": "Pieza de posicionamiento diferencial (criterio/evals IA)",
		"evidence": [
			"e1",
			"e2"
		],
		"status": "done"
	},
	{
		"id": "a2",
		"title": "OddSmith desplegado con TDD + workflow 3 agentes",
		"date": "2026",
		"kind": "project",
		"description": "Calculadora de valor esperado con dominio en TS puro, TDD, y workflow de agentes público commit a commit.",
		"skills": [
			"TypeScript",
			"React",
			"TDD",
			"AI agents"
		],
		"impact": "Prueba pública del método de verificación",
		"evidence": [
			"e2",
			"e3"
		],
		"status": "done"
	},
	{
		"id": "a3",
		"title": "WebEster: cliente real en producción",
		"date": "2026",
		"kind": "project",
		"description": "Web para consulta de psicología: servicios, WhatsApp, Doctoralia, accesibilidad.",
		"skills": [
			"React",
			"TypeScript",
			"Client work"
		],
		"impact": "Experiencia con cliente real y entrega",
		"evidence": [
			"e4"
		],
		"status": "done"
	},
	{
		"id": "a4",
		"title": "Prácticas Lean Mind (TDD estricto)",
		"date": "2026-07",
		"kind": "experience",
		"description": "Producto en vivo con TDD; app Pomodoro en tiempo real (Node/Express/Socket.io); katas y code review.",
		"skills": [
			"TDD",
			"Node.js",
			"Socket.io",
			"Java",
			"MySQL"
		],
		"impact": "Cultura de calidad; lead nº1 para empleo",
		"evidence": [
			"e5"
		],
		"status": "done"
	},
	{
		"id": "a5",
		"title": "Almuerzos: full-stack con Supabase",
		"date": "2026",
		"kind": "project",
		"description": "Auth y datos en Supabase, frontend React+TS.",
		"skills": [
			"React",
			"Supabase",
			"TypeScript"
		],
		"impact": "Full-stack desplegado",
		"evidence": [
			"e6"
		],
		"status": "done"
	},
	{
		"id": "a6",
		"title": "FP Grado Superior Desarrollo Web completado",
		"date": "2026",
		"kind": "milestone",
		"description": "Ilerna, Sevilla.",
		"skills": [
			"Web development"
		],
		"impact": "Titulación formal",
		"evidence": [],
		"status": "done"
	},
	{
		"id": "a7",
		"title": "Blender pipeline tools (Python) en Bwater",
		"date": "2021-2024",
		"kind": "experience",
		"description": "Herramientas y scripts para agilizar workflows de estudio de animación.",
		"skills": [
			"Python",
			"Blender",
			"Tooling"
		],
		"impact": "Python aplicado + automatización real",
		"evidence": [],
		"status": "done"
	},
	{
		"id": "a8",
		"title": "invoice-extractor: extracción LLM verificada con TDD (22 tests discriminantes, 3 gates)",
		"date": "2026-12-29",
		"kind": "project",
		"description": "Dominio puro en TS + schema Zod + reglas de negocio (los importes deben cuadrar). Cliente LLM intercambiable: fake en tests, OpenAI-compatible en producción. Fallo estructurado con nivel de confianza. Tests/tipos/lint en verde. Repo público.",
		"skills": [
			"TypeScript",
			"TDD",
			"LLM APIs",
			"Evals",
			"Vitest"
		],
		"impact": "Primera evidencia pública de TDD/evals aplicados a LLMs; Proyecto 1 del plan",
		"evidence": [
			"e7"
		],
		"status": "in-progress"
	}
];

export const evidence: Evidence[] = [
	{
		"id": "e1",
		"type": "post",
		"url": "https://luismontoto.dev/blog/how-i-work-with-coding-agents",
		"label": "Artículo: How I work with coding agents",
		"verification_level": "self-verified",
		"date": "2026-12-26"
	},
	{
		"id": "e2",
		"type": "repo",
		"url": "https://github.com/luismontoto/OddSmith",
		"label": "Repo OddSmith (+ .opencode/agents, devlog)",
		"verification_level": "self-verified",
		"date": "2026"
	},
	{
		"id": "e3",
		"type": "demo",
		"url": "https://oddsmith-seven.vercel.app/",
		"label": "OddSmith live",
		"verification_level": "self-verified",
		"date": "2026"
	},
	{
		"id": "e4",
		"type": "demo",
		"url": "https://web-ester-tau.vercel.app/",
		"label": "WebEster live (cliente)",
		"verification_level": "third-party",
		"date": "2026"
	},
	{
		"id": "e5",
		"type": "testimonial",
		"url": "",
		"label": "Lean Mind internship (código privado, método público)",
		"verification_level": "third-party",
		"date": "2026-07"
	},
	{
		"id": "e6",
		"type": "repo",
		"url": "https://github.com/luismontoto/almuerzos-app",
		"label": "Repo Almuerzos",
		"verification_level": "self-verified",
		"date": "2026"
	},
	{
		"id": "e7",
		"type": "repo",
		"url": "https://github.com/luismontoto/invoice-extractor",
		"label": "Repo invoice-extractor (22 tests discriminantes, 3 gates)",
		"verification_level": "self-verified",
		"date": "2026-12-29"
	}
];

export const skills: LedgerSkill[] = [
	{
		"id": "sk1",
		"name": "TypeScript",
		"category": "core",
		"level": 4,
		"target": 5,
		"evidence": [
			"e2",
			"e6"
		]
	},
	{
		"id": "sk2",
		"name": "React",
		"category": "core",
		"level": 4,
		"target": 5,
		"evidence": [
			"e3",
			"e4"
		]
	},
	{
		"id": "sk3",
		"name": "Node.js",
		"category": "core",
		"level": 3,
		"target": 4,
		"evidence": [
			"e5"
		]
	},
	{
		"id": "sk4",
		"name": "SQL (PostgreSQL/MySQL)",
		"category": "core",
		"level": 3,
		"target": 4,
		"evidence": [
			"e5"
		]
	},
	{
		"id": "sk5",
		"name": "TDD / Vitest",
		"category": "testing",
		"level": 4,
		"target": 5,
		"evidence": [
			"e2",
			"e5"
		]
	},
	{
		"id": "sk6",
		"name": "Python",
		"category": "ai",
		"level": 2,
		"target": 4,
		"evidence": []
	},
	{
		"id": "sk7",
		"name": "LLM APIs / structured output",
		"category": "ai",
		"level": 1,
		"target": 4,
		"evidence": []
	},
	{
		"id": "sk8",
		"name": "RAG / pgvector",
		"category": "ai",
		"level": 1,
		"target": 4,
		"evidence": []
	},
	{
		"id": "sk9",
		"name": "Evals de sistemas IA",
		"category": "ai",
		"level": 1,
		"target": 4,
		"evidence": [
			"e1"
		]
	},
	{
		"id": "sk10",
		"name": "Agentes / MCP",
		"category": "ai",
		"level": 2,
		"target": 4,
		"evidence": [
			"e1",
			"e2"
		]
	},
	{
		"id": "sk11",
		"name": "Docker / CI-CD",
		"category": "tools",
		"level": 3,
		"target": 4,
		"evidence": []
	},
	{
		"id": "sk12",
		"name": "Supabase",
		"category": "tools",
		"level": 3,
		"target": 4,
		"evidence": [
			"e6"
		]
	}
];

export const log: LogEntry[] = [
	{
		"week": 1,
		"date": "2026-12-28",
		"hours": 0,
		"applications": 0,
		"interviews": 0,
		"notes": "Ledger A+B completo y público (repo career-ledger + página /ledger). Mensaje a Lean Mind enviado. invoice-extractor: esqueleto con 22 tests discriminantes y 3 gates en verde, repo público.",
		"achievements": [
			"a8"
		]
	}
];

export const evidenceById: Record<string, Evidence> = Object.fromEntries(evidence.map((e) => [e.id, e]));

export function goalProgress(goalId: string): { done: number; total: number; pct: number } {
	const gs = steps.filter((s) => s.goal_id === goalId);
	const done = gs.filter((s) => s.status === 'done').length;
	return { done, total: gs.length, pct: gs.length ? Math.round((done / gs.length) * 100) : 0 };
}
