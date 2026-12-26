import {cp, mkdir, writeFile} from 'node:fs/promises';
import {projects} from './projects.mjs';

await mkdir('dist', {recursive:true});
await cp('static', 'dist', {recursive:true});

const github = 'https://github.com/aminekell';
const linkedin = 'https://www.linkedin.com/in/amine-kella-99914b280/';
const email = 'amine.kella.swe@gmail.com';
const title = 'Amine Kella — Junior Software Engineer';
const description = 'Amine Kella, junior software engineer in Casablanca, Morocco. Explore our team projects HirePath, Minishell and ft_irc using Spring Boot, React, C and C++.';
const paths = {
  down: '<path d="M12 3v17m-7-7 7 7 7-7"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  arrow: '<path d="M5 19 19 5M6 5h13v13"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
  github: '<path d="M9 22v-4c-4 1-4-2-6-2m12 6v-4a4 4 0 0 0-1-3c4-.4 7-2 7-6a5 5 0 0 0-1.5-3.5A5 5 0 0 0 19 2c-2 0-3 1-4 1.5a12 12 0 0 0-6 0C8 3 7 2 5 2a5 5 0 0 0-.5 3.5A5 5 0 0 0 3 9c0 4 3 5.6 7 6a4 4 0 0 0-1 3"/>',
  linkedin: '<rect x="2.5" y="2.5" width="19" height="19" rx="3"/><path stroke-width="2.4" d="M7.5 10v7m0-10v.1M12 17v-7m0 3a2.6 2.6 0 0 1 5.2 0v4"/>',
  menu: '<path d="M3 7h18M3 17h18"/>'
};
const icon = name => `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
const social = `<a href="${github}" aria-label="GitHub">${icon('github')}</a><a href="${linkedin}" aria-label="LinkedIn">${icon('linkedin')}</a><a href="mailto:${email}" aria-label="Email Amine">${icon('mail')}</a>`;
const logo = '<a class="identity" href="./"><span aria-hidden="true">&gt;_</span>Amine Kella</a>';
const cvFile = 'Amine_Kella_Junior_Software_Engineer.pdf';
const cv = `<a class="cv" href="assets/${cvFile}" download="${cvFile}">Download CV ${icon('download')}</a>`;
function page(heading, content, summary=description) {
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${heading}</title>
<meta name="description" content="${summary}">
<meta property="og:title" content="${heading}">
<meta property="og:description" content="${summary}">
<meta property="og:type" content="website">
<meta property="og:image" content="https://aminekell.github.io/aminekell/assets/social.jpg">
<meta property="og:image:alt" content="Amine Kella, junior software engineer. Backend and systems projects.">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="style.css"><script defer src="site.js"></script>
</head>
<body>
<svg width="0" height="0" aria-hidden="true" style="position:absolute">
  <defs>
    <!-- Map warm highlights to blue while preserving the ink and paper texture. -->
    <filter id="blue-ink" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
      <feColorMatrix values="0 0 0 0 0
                             0 0 0 0 0
                             0 0 0 0 0
                             6 -6 0 0 -.6" result="warm"/>
      <feColorMatrix in="SourceGraphic" values=".12 0 .88 0 0
                                                .14 .86 0 0 0
                                                1 0 0 0 0
                                                0 0 0 1 0" result="blue"/>
      <feComposite in="blue" in2="warm" operator="in"/>
      <feComposite in2="SourceGraphic" operator="over"/>
    </filter>
  </defs>
</svg>
<a href="#main" class="skip-link">Skip to content</a>
<div class="backdrop" aria-hidden="true">
  <svg viewBox="0 0 1400 900" preserveAspectRatio="none" fill="none">
    <defs>
      <path id="wave" pathLength="100" d="M-60 580C195 360 215 830 660 600S1120 400 1460 145"/>
    </defs>
    <g stroke="currentColor">
      <use href="#wave" stroke-dasharray=".18 .65"/>
      <use href="#wave" y="15" opacity=".55"/>
      <use href="#wave" y="29" opacity=".35"/>
      <use href="#wave" y="42" opacity=".2"/>
    </g>
    <use class="comet" href="#wave" stroke="var(--accent)" stroke-width="3" stroke-dasharray="1 24" stroke-linecap="round"/>
  </svg>
  ${[[4,23],[20,8],[42,74],[72,6],[96,33],[8,81],[61,88],[93,74],[36,55],[54,19],[22,92],[80,53]].map(([x,y],i)=>
    `<i style="left:${x}%;top:${y}%;--phase:-${i*1.7}s;--period:${9+i%5}s"></i>`
  ).join('')}
</div>
<button class="motion" hidden aria-label="Pause background animation">
  <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="currentColor">
    <path class="pause" d="M5 3h3v14H5zM12 3h3v14h-3z"/>
    <path class="play" d="M5 2l12 8-12 8z"/>
  </svg>
</button>
<header><div class="wrap bar">${logo}
<button id="toggle" aria-controls="navigation" aria-expanded="false" aria-label="Menu" hidden>${icon('menu')}</button>
<nav id="navigation" aria-label="Main"><a href="./#work">Work</a><a href="./#about">About</a><a href="./#contact">Contact</a>${cv}</nav></div></header>
<main id="main"${heading===title ? "" : ' class="wrap"'}>${content}</main>
<footer class="wrap"><a href="./#main">Amine Kella ↑</a><div class="social">${social}</div></footer></body></html>`;
}
const repo = p => github+'/'+p.repo;
function card(p) {
  return `<article class="card"><a href="${p.slug}.html">
  <img alt="" ${p.slug==='minishell'?'class="blue-art" ':''}src="assets/${p.slug}.webp" width="840" height="320" loading="lazy">
  <div class="info"><h3>${p.name} ${icon('arrow')}</h3>
  <p class="mono">${p.year} · ${p.repo?'42 team project':p.role}</p>
  <p>${p.summary}</p><ul>${p.tools.map(t=>`<li>${t}</li>`).join('')}</ul></div></a></article>`;
}
const directory = `<section class="directory" hidden aria-labelledby="directory-title">
  <h2 id="directory-title">Try the company search</h2>
  <p>This demo uses fictional companies and shows two results per page. HirePath defaults to ten.</p>
  <label for="query">Company name</label>
  <input id="query" type="search" value="nova" placeholder="All companies" autocomplete="off">
  <div role="status" aria-atomic="true">
    <p id="matches"></p>
    <ul id="companies"></ul>
  </div>
  <div class="pager">
    <button type="button" id="previous">← Previous</button>
    <button type="button" id="next">Next →</button>
  </div>
  <p class="hint">Try “NOVA” or clear the search. Nova Studio has an incomplete profile, so it stays hidden in both cases.</p>
</section>`;
function project(p) {
  return page(p.name+' — Amine Kella',`<article class="reading">
  <a href="./#work">← Selected work</a><p class="mono">${p.year} · ${p.repo?'42 team project':p.role}</p>
  <h1>${p.name}</h1><p class="lead">${p.summary}</p>
  ${p.slug==="hirepath"?directory:""}
  <img alt="" width="840" height="320" ${p.slug==='minishell'?'class="blue-art" ':''}src="assets/${p.slug}.webp">
  <p><strong>Tools</strong> · ${p.tools.join(', ')}</p>
  ${[['Problem',p.problem],[p.repo?'How we built it':'From onboarding to a public profile',p.contribution],[p.repo?'Constraint':'How search works',p.constraint],[p.repo?'What we learned':'Why we return a total',p.learning],[p.repo?'Try it locally':'Who can edit a profile?',p.evidence]].map(([label,copy])=>`<h2>${label}</h2><p>${copy}</p>`).join('')}
  ${p.slug==='minishell'?'<p><a href="'+repo(p)+'/commit/55b497fda2758cee5fa80c4ac7cba9838d00793b">Review my Linux startup fix</a></p>':''}
  ${p.repo ? `<a class="btn" href="${repo(p)}">View source on GitHub ${icon('arrow')}</a>` : `<a class="btn" href="mailto:${email}?subject=HirePath%20project">Ask about HirePath ${icon('mail')}</a>`}</article>`,p.summary);
}
for (const p of projects) await writeFile('dist/'+p.slug+'.html',project(p));

const bio = 'I’m a software engineering student based in Casablanca, Morocco. I joined 1337 Coding School in Khouribga, part of the 42 Network, in 2023. I started with C and C++ on Linux and now work across Spring Boot and React.';
const approach = 'I like to follow a request from start to finish. In a shell, that means tracing a command through a pipe. In a web application, it means following the request from the proxy to the database.';
const home = `<section class="intro" aria-labelledby="name"><div class="hero wrap">
<div><div class="profile-intro">
  <button type="button" class="portrait" popovertarget="photo" aria-label="View full photo of Amine Kella"><img src="assets/amine.png" width="460" height="460" fetchpriority="high" alt="Amine Kella"></button>
  <div id="photo" popover role="dialog" aria-label="Photo of Amine Kella">
    <img src="assets/amine.png" width="460" height="460" alt="Amine Kella">
    <button type="button" popovertarget="photo" popovertargetaction="hide" autofocus>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" stroke="currentColor" stroke-width="2"><path d="M3 3l12 12M15 3L3 15"/></svg>
      Close photo
    </button>
  </div>
  <p class="eyebrow">Junior software engineer</p>
</div>
<h1 id="name">Amine Kella<span>.</span></h1>
<p class="lead">I work on <strong>backend services</strong> with Java and Spring Boot. On HirePath, five of us built a recruitment platform for job seekers and employers.</p>
<div class="actions"><a class="btn" href="#work">View selected work ${icon('down')}</a><div class="social">${social}</div></div></div>
<div class="workstation">
<svg class="sky" aria-hidden="true" viewBox="-120 -100 1440 1000" fill="none">
  <defs>
    <path id="orbit" pathLength="100" d="M36 442C-24 240 235 27 574 4S1190 90 1198 336S975 788 625 820S88 672 36 442Z"/>
    <path id="spark" d="M-18-5H-5V-18H5V-5H18V5H5V18H-5V5H-18Z"/>
  </defs>
  <use href="#orbit" stroke="#c4d2ec" stroke-width="2.6" stroke-dasharray=".35 .85"/>
  <use href="#orbit" class="satellite" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-dasharray=".15 99.85"/>
  <g stroke="currentColor" stroke-width="7" stroke-linecap="square" stroke-linejoin="bevel">
    <g transform="translate(86 124) rotate(-12)">
      <path class="drift" d="M-24-12L-40 0L-24 12M24-12L40 0L24 12M9-24L-9 24"/>
    </g>
    <g transform="translate(1122 550) rotate(10)">
      <path class="drift slow" d="M-12-27H-24V-8L-34 0L-24 8V27H-12M12-27H24V-8L34 0L24 8V27H12"/>
    </g>
  </g>
  <g fill="currentColor">
    <g transform="translate(978 20)"><use href="#spark" class="glint"/></g>
    <g transform="translate(65 615) scale(.76)"><use href="#spark" class="glint slow"/></g>
    <g transform="translate(767 798) scale(.58)"><use href="#spark" class="glint"/></g>
    <g transform="translate(1175 165) scale(.65)"><use href="#spark" class="glint slow"/></g>
  </g>
</svg>
<img class="blue-art" src="assets/desk.webp" width="1200" height="800" fetchpriority="high" alt="A smiling retro computer beside a coffee mug and a plant.">
<button hidden class="face" aria-label="Make the computer wink">
  <svg aria-hidden="true" viewBox="0 0 1200 800">
    <path fill="#13110e" d="M462 199h155v57H462z"/>
    <g class="eyes" fill="#3880ff">
      <path d="M479 212l29-1-2 34-29 1z"/>
      <path class="lid" d="M573 208l29-1-2 35-29 1z"/>
    </g>
    <path class="heart" fill="currentColor" d="M-18-16h12v6H6v-6h12v6h6V2h-6v6h-6v6H6v6H-6v-6h-6V8h-6V2h-6v-12h6z"/>
  </svg>
</button>
</div></div>
</section>
<section id="work" class="wrap"><div class="heading"><h2>Selected work</h2><a href="${github}?tab=repositories">${icon('github')} All repositories ${icon('arrow')}</a></div>
<div class="grid">${projects.map(card).join('')}</div></section>
<section id="about" class="split wrap"><div><h2>About me</h2>
<p>${bio}</p><p>${approach}</p>${cv}</div>
<div><h2>More projects</h2>
<h3>PrompTrial · 2026</h3><p>I built a Spring Boot and React prototype for comparing prompts through blind judging and scorecard validation.</p>
<h3><a href="${github}/Inception">Inception</a> · 2026</h3><p>I used Docker to run NGINX, WordPress and MariaDB with TLS and persistent storage.</p>
<h3><a href="${github}/42-philosophers">Philosophers</a> · 2025</h3><p>I used POSIX mutexes and semaphores to coordinate threads and processes and detect starvation.</p></div></section>
<section id="contact" class="wrap"><h2>Get in touch</h2><p>For junior roles, internships or collaborations, send a brief description and a timeline. I’ll reply by email about fit and availability.</p>
<a class="btn" href="mailto:${email}">${icon('mail')} ${email}</a></section>`;
await writeFile('dist/index.html',page(title,home));
const resume = `<article class="reading resume">
<h1>Amine Kella</h1><p class="lead">Junior Software Engineer · Casablanca, Morocco</p>
<p><a href="mailto:${email}">${email}</a> · <a href="${github}">GitHub</a> · <a href="${linkedin}">LinkedIn</a></p>
${cv}
<h2>Education</h2><p>1337 Coding School (42 Network), Khouribga, Morocco · 2023–present<br>Project-based software engineering program</p>
<h2>Project experience</h2>
<h3><a href="hirepath.html">HirePath</a> · Team of 5 · 2026</h3>
<p>We built company onboarding and a searchable directory with React, Spring Boot and PostgreSQL. We used JPQL for paginated searches and NestJS to check profile ownership before edits.</p>
<h3>PrompTrial · 2026</h3><p>I built a Spring Boot and React prototype for blind prompt comparisons and scorecard validation.</p>
<h3><a href="${github}/Inception">Inception</a> · 2026</h3><p>I containerized NGINX, WordPress and MariaDB with custom images, TLS and persistent volumes.</p>
<h3><a href="minishell.html">Minishell</a> · Team project · 2025</h3><p>We implemented quote-aware tokenization and expansion of environment variables and exit status in C.</p>
<h3><a href="irc.html">ft_irc</a> · Team project · 2025</h3><p>We added registration and command dispatch to a nonblocking C++ server using poll().</p>
<h3><a href="${github}/42-philosophers">Philosophers</a> · 2025</h3><p>I synchronized threads and processes with mutexes and semaphores to detect starvation.</p>
<h3>C++ modules · 42 coursework</h3><p>I implemented a bounds-checked array template with deep copying and merge-insertion sorting using the STL.</p>
<h2>Technical skills</h2><p>Java, C, C++, TypeScript, JavaScript, SQL, Spring Boot, Spring Data JPA, REST APIs, PostgreSQL, NestJS, React, Git, GitHub Actions, Maven, Docker and Linux.</p>
<h2>Languages</h2><p>Arabic (native) · English (B2) · French (A2)</p></article>`;
await writeFile('dist/cv.html',page('Amine Kella — CV',resume,'Junior software engineer in Casablanca with project experience in Spring Boot, React and C/C++ systems programming.'));
