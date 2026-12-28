#!/usr/bin/env node
// Sincroniza el Career Ledger hacia el sitio.
// Fuente de verdad: ~/Projects/career-ledger/data/*.json
// Destino (generado, se commitea): src/data/ledger.ts
// Regenerar: npm run sync:ledger
// Si la fuente no existe (p. ej. build en Vercel), conserva el archivo ya commiteado.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const root = join(scriptDir, '..');
const src = join(root, '../../career-ledger/data');
const out = join(root, 'src/data/ledger.ts');

const files = ['goals', 'steps', 'achievements', 'evidence', 'skills', 'log'];

if (!existsSync(src)) {
	console.warn(`[sync-ledger] Fuente no encontrada (${src}). Se conserva src/data/ledger.ts existente.`);
	process.exit(0);
}

const data = {};
for (const f of files) {
	const p = join(src, `${f}.json`);
	data[f] = existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : [];
}

const interfaces = `// GENERADO por scripts/sync-ledger.mjs — no editar a mano.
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
`;

const j = (v) => JSON.stringify(v, null, '\t');

const consts = `
export const goals: Goal[] = ${j(data.goals)};

export const steps: Step[] = ${j(data.steps)};

export const achievements: Achievement[] = ${j(data.achievements)};

export const evidence: Evidence[] = ${j(data.evidence)};

export const skills: LedgerSkill[] = ${j(data.skills)};

export const log: LogEntry[] = ${j(data.log)};
`;

const helpers = `
export const evidenceById: Record<string, Evidence> = Object.fromEntries(evidence.map((e) => [e.id, e]));

export function goalProgress(goalId: string): { done: number; total: number; pct: number } {
	const gs = steps.filter((s) => s.goal_id === goalId);
	const done = gs.filter((s) => s.status === 'done').length;
	return { done, total: gs.length, pct: gs.length ? Math.round((done / gs.length) * 100) : 0 };
}
`;

writeFileSync(out, interfaces + consts + helpers);
console.log(`[sync-ledger] src/data/ledger.ts generado desde ${src}`);