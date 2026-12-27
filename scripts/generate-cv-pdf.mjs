// Generates public/cv.pdf from the same data that powers the /cv page.
// Usage: npm run cv:pdf  (requires chromium on PATH)
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { cv } from '../src/data/cv.ts';
import { projects } from '../src/data/projects.ts';

const esc = (s) =>
	String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const shortUrl = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

const cvProjects = ['psychology-website', 'oddsmith', 'almuerzos-app', 'wh40k-analyzer']
	.map((id) => projects.find((p) => p.id === id))
	.filter(Boolean);

const contact = [
	cv.location,
	cv.phone,
	`<a href="mailto:${cv.email}">${cv.email}</a>`,
	`<a href="${cv.website}">${shortUrl(cv.website)}</a>`,
	`<a href="${cv.github}">${shortUrl(cv.github)}</a>`,
	`<a href="${cv.linkedin}">${shortUrl(cv.linkedin)}</a>`,
].join('<span class="sep">·</span>');

const experienceHtml = cv.experience
	.map(
		(exp) => `
	<div class="entry">
		<div class="entry-head"><span class="role">${esc(exp.role)}</span><span class="period">${esc(exp.period)}</span></div>
		<div class="company">${esc(exp.company)}</div>
		<ul>${exp.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
	</div>`
	)
	.join('');

const projectsHtml = cvProjects
	.map((p) => {
		const links = [
			p.link && `<a href="${p.link}">${shortUrl(p.link)}</a>`,
			p.repo && `<a href="${p.repo}">${shortUrl(p.repo)}</a>`,
			p.id === 'oddsmith' &&
				'<a href="https://luismontoto.dev/blog/how-i-work-with-coding-agents">luismontoto.dev/blog/how-i-work-with-coding-agents</a>',
		]
			.filter(Boolean)
			.join('<span class="sep">·</span>');
		return `
	<div class="entry">
		<div class="entry-head"><span class="role">${esc(p.title)} <span class="status">(${esc(p.status)})</span></span><span class="period proj-stack">${esc(p.tags.slice(0, 4).join(' · '))}</span></div>
		<div>${esc(p.cvLine)}</div>
		<div class="proj-links">${links}</div>
	</div>`;
	})
	.join('');

const skillsHtml = cv.skills
	.map(
		(s) =>
			`<div class="skills-row"><span class="skills-cat">${esc(s.category)}:</span> ${esc(s.items.join(' · '))}</div>`
	)
	.join('');

const educationHtml = cv.education
	.map(
		(e) => `
	<div class="edu">
		<span class="degree">${esc(e.degree)}</span> <span class="meta">— ${esc(e.institution)} · ${esc(e.period)}</span>
	</div>`
	)
	.join('');

const languagesHtml = cv.languages.map((l) => `${esc(l.name)} — ${esc(l.level)}`).join('<span class="sep">·</span>');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
	@page { size: A4; margin: 9mm 12mm; }
	* { box-sizing: border-box; margin: 0; padding: 0; }
	body { font-family: 'Inter', sans-serif; color: #1f2937; font-size: 9pt; line-height: 1.32; }
	a { color: #4f46e5; text-decoration: none; }
	header { margin-bottom: 3.5pt; }
	h1 { font-size: 17pt; font-weight: 700; color: #111827; letter-spacing: -0.02em; }
	.title { font-size: 10.5pt; font-weight: 600; color: #4f46e5; margin: 1.5pt 0 4pt; }
	.contact { font-size: 8pt; color: #4b5563; }
	.contact a { color: #4b5563; }
	.sep { margin: 0 3.5pt; color: #9ca3af; }
	section { margin-top: 5.5pt; }
	h2 { font-size: 9pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #111827; border-bottom: 1.5pt solid #4f46e5; padding-bottom: 2pt; margin-bottom: 3.5pt; }
	.entry { margin-bottom: 4pt; }
	.entry-head { display: flex; justify-content: space-between; align-items: baseline; gap: 8pt; }
	.role { font-weight: 600; font-size: 9.5pt; color: #111827; }
	.status { font-weight: 500; font-size: 8pt; color: #6b7280; }
	.period { font-size: 8pt; color: #6b7280; white-space: nowrap; }
	.company { font-size: 8.5pt; color: #4f46e5; font-weight: 500; margin-bottom: 1.5pt; }
	ul { padding-left: 12pt; }
	li { margin-bottom: 0.5pt; }
	.proj-stack { font-weight: 400; }
	.proj-links { font-size: 8pt; margin-top: 1pt; }
	.skills-row { margin-bottom: 1.5pt; }
	.skills-cat { font-weight: 600; color: #111827; }
	.edu { margin-bottom: 2pt; }
	.edu .degree { font-weight: 600; color: #111827; }
	.edu .meta { font-size: 8.3pt; color: #6b7280; }
</style>
</head>
<body>
	<header>
		<h1>${esc(cv.name)}</h1>
		<div class="title">${esc(cv.title)}</div>
		<div class="contact">${contact}</div>
	</header>
	<section><h2>Profile</h2><p>${esc(cv.summary)}</p></section>
	<section><h2>Experience</h2>${experienceHtml}</section>
	<section><h2>Projects</h2>${projectsHtml}</section>
	<section><h2>Skills</h2>${skillsHtml}</section>
	<section><h2>Education</h2>${educationHtml}</section>
	<section><h2>Languages</h2><p>${languagesHtml}</p></section>
</body>
</html>`;

const dir = mkdtempSync(join(tmpdir(), 'cv-'));
const htmlPath = join(dir, 'cv.html');
writeFileSync(htmlPath, html);

const out = join(process.cwd(), 'public', 'cv.pdf');
execFileSync(
	'chromium',
	[
		'--headless=new',
		'--no-sandbox',
		'--disable-gpu',
		'--no-pdf-header-footer',
		'--virtual-time-budget=10000',
		`--print-to-pdf=${out}`,
		htmlPath,
	],
	{ stdio: 'inherit' }
);
console.log(`CV written to ${out}`);
