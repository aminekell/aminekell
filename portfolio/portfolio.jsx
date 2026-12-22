import React, { useDeferredValue, useEffect, useRef, useState } from 'react';
import snapshot from './github-repositories.json';

const profile = 'https://github.com/aminekell';
const linkedin = 'https://www.linkedin.com/in/amine-kella-99914b280/';
const sections = [
  ['projects', 'Work'],
  ['skill-explorer', 'Skills'],
  ['github', 'GitHub'],
  ['contact', 'Contact'],
];
const projects = [
  {
    id: 'hirepath-work',
    title: 'HirePath',
    category: 'Backend & web',
    stack: ['React', 'NestJS', 'Spring Boot'],
    description:
      'A team recruitment platform. My contributions include company onboarding, profile management, backend validation, image uploads and dashboard integrations.',
    href: 'lab.html#project-records',
    link: 'Project details',
  },
  {
    id: 'minishell',
    title: 'Minishell',
    category: 'Systems',
    stack: ['C', 'Linux', 'POSIX'],
    description:
      'A Unix shell with command parsing, environment expansion, pipelines, redirections and built-in commands.',
    href: `${profile}/42-minishell`,
    link: 'Source code',
  },
  {
    id: 'inception',
    title: 'Inception',
    category: 'Infrastructure',
    stack: ['Docker', 'NGINX', 'MariaDB'],
    description:
      'A containerized web infrastructure with HTTPS, service networking and persistent storage.',
    href: `${profile}/Inception`,
    link: 'Source code',
  },
  {
    id: 'irc',
    title: 'IRC server',
    category: 'Networking',
    stack: ['C++', 'TCP', 'Sockets'],
    description:
      'A nonblocking IRC server handling client connections, channels and message routing.',
    href: `${profile}/42-ft-irc`,
    link: 'Source code',
  },
];
const skillGroups = [
  { name: 'Backend', skills: ['Java', 'Spring Boot', 'REST APIs', 'PostgreSQL'] },
  { name: 'Systems', skills: ['C', 'C++', 'Linux', 'Networking', 'Concurrency'] },
  { name: 'Frontend', skills: ['JavaScript', 'TypeScript', 'React', 'HTML', 'CSS'] },
  { name: 'Infrastructure', skills: ['Docker', 'NGINX', 'Git'] },
];
const languageColors = {
  C: '#829ad9',
  'C++': '#d8a1d7',
  Java: '#e5a66f',
  JavaScript: '#d8d478',
  TypeScript: '#7ebad9',
  Dockerfile: '#67bbb5',
  Other: '#98a19b',
};

function languageStats(repositories) {
  const counts = new Map();
  for (const repo of repositories) {
    const language = repo.language || 'Other';
    counts.set(language, (counts.get(language) || 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]);
}

function useRepositories() {
  const [repositories, setRepositories] = useState(snapshot);
  const [status, setStatus] = useState('saved');
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const data = [];
        let page = 1;
        while (true) {
          const response = await fetch(
            `https://api.github.com/users/aminekell/repos?per_page=100&sort=updated&page=${page}`,
            {
              signal: AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]),
              headers: { Accept: 'application/vnd.github+json' },
            },
          );
          if (!response.ok) throw new Error('GitHub unavailable');
          const entries = await response.json();
          if (!Array.isArray(entries)) throw new Error('Invalid GitHub response');
          data.push(...entries);
          if (entries.length < 100) break;
          page += 1;
        }
        const publicRepos = data.filter(
          (repo) =>
            !repo.private &&
            !repo.fork &&
            typeof repo.name === 'string' &&
            repo.html_url === `${profile}/${repo.name}`,
        );
        if (!controller.signal.aborted) {
          setRepositories(publicRepos);
          setStatus('live');
        }
      } catch {
        if (!controller.signal.aborted) setStatus('saved');
      }
    }
    load();
    return () => controller.abort();
  }, []);
  return { repositories, status };
}

function useTheme() {
  const [theme, setTheme] = useState('dark');
  useEffect(() => {
    try {
      const saved = localStorage.getItem('amine-portfolio-theme');
      if (saved === 'light' || saved === 'dark') setTheme(saved);
    } catch {
      /* Browsers can disable local storage. */
    }
  }, []);
  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('amine-portfolio-theme', next);
    } catch {
      /* Theme still works for this visit. */
    }
  }
  return { theme, toggle };
}

function useReadingPosition() {
  const [position, setPosition] = useState({ progress: 0, active: '' });
  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      let active = '';
      for (const [id] of sections) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= Math.min(180, window.innerHeight / 3))
          active = id;
      }
      if (max > 0 && window.scrollY >= max - 2) active = 'contact';
      setPosition({ progress, active });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    schedule();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return position;
}

function Arrow({ diagonal = true }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '↓'}</span>;
}

function Header({ theme, toggleTheme }) {
  const { progress, active } = useReadingPosition();
  return (
    <header className="site-header" id="top">
      <div className="reading-progress" style={{ width: `${progress}%` }} aria-hidden="true" />
      <div className="shell header-content">
        <a className="brand" href="#main" aria-label="Amine Kella home">
          <span className="brand-mark">
            ak<span>_</span>
          </span>
        </a>
        <nav aria-label="Main navigation">
          {sections.map(([id, label]) => (
            <a
              key={id}
              className={active === id ? 'nav-active' : ''}
              aria-current={active === id ? 'location' : undefined}
              href={`#${id}`}
            >
              {label}
            </a>
          ))}
        </nav>
        <button
          className="theme-toggle"
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          <span aria-hidden="true">{theme === 'dark' ? '☼' : '◐'}</span>
          <span className="theme-label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    </header>
  );
}

function SpotlightSurface({ as: Element = 'article', className, children, ...props }) {
  function trackPointer(event) {
    if (
      event.pointerType === 'touch' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const surface = event.currentTarget;
    const bounds = surface.getBoundingClientRect();
    surface.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`);
    surface.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`);
  }
  return (
    <Element {...props} className={`${className} spotlight-surface`} onPointerMove={trackPointer}>
      {children}
    </Element>
  );
}

function GitHubOverview({ repositories, status, activeLanguage, onLanguageSelect }) {
  const stats = languageStats(repositories);
  const total = repositories.length;
  const [highlightedLanguage, setHighlightedLanguage] = useState('');
  const focusedLanguage =
    highlightedLanguage || (stats.some(([name]) => name === activeLanguage) ? activeLanguage : '');
  return (
    <SpotlightSurface as="aside" className="github-overview" aria-label="GitHub profile overview">
      <div className="overview-top">
        <span className="mono">GITHUB / PROFILE</span>
        <span className="connection" data-state={status}>
          <i />
          {status === 'live' ? 'Live' : 'Saved data'}
        </span>
      </div>
      <div className="github-user">
        <img
          src="https://avatars.githubusercontent.com/u/132770697?v=4&s=96"
          alt=""
          width="48"
          height="48"
        />
        <div>
          <strong>Amine Kella</strong>
          <a href={profile}>
            @aminekell <Arrow />
          </a>
        </div>
      </div>
      <div className="overview-count">
        <strong>{total.toString().padStart(2, '0')}</strong>
        <span>Public repositories</span>
      </div>
      <div className="language-chart" aria-label="Repository primary language distribution">
        {stats.map(([language, count]) => (
          <span
            key={language}
            title={`${language}: ${count} repositories`}
            data-dimmed={Boolean(focusedLanguage && focusedLanguage !== language)}
            style={{
              flexGrow: count,
              background: languageColors[language] || languageColors.Other,
            }}
          />
        ))}
      </div>
      <ul className="language-legend">
        {stats.map(([language, count]) => (
          <li key={language}>
            <a
              className="language-filter-link"
              href="#github"
              data-selected={activeLanguage === language}
              aria-label={`View ${count} ${language} repositories`}
              onPointerEnter={() => setHighlightedLanguage(language)}
              onPointerLeave={() => setHighlightedLanguage('')}
              onFocus={() => setHighlightedLanguage(language)}
              onBlur={() => setHighlightedLanguage('')}
              onClick={() => onLanguageSelect(language)}
            >
              <span
                className="language-dot"
                style={{ background: languageColors[language] || languageColors.Other }}
              />
              <span>{language}</span>
              <strong>{count}</strong>
            </a>
          </li>
        ))}
      </ul>
      <a className="overview-link" href="#github" onClick={() => onLanguageSelect('')}>
        Explore repositories <span aria-hidden="true">→</span>
      </a>
    </SpotlightSurface>
  );
}

function Hero({ repositories, status, activeLanguage, onLanguageSelect }) {
  return (
    <section className="hero" aria-labelledby="name">
      <div className="hero-copy">
        <div className="overline mono">
          <span className="status-dot" /> 1337 KHOURIBGA <span className="overline-divider">/</span>{' '}
          MOROCCO
        </div>
        <h1 id="name">
          Amine
          <br />
          <span>
            Kella<span className="name-dot">.</span>
          </span>
        </h1>
        <p className="hero-role">Software engineering student</p>
        <p className="hero-description">
          Building backend services and exploring the inner workings of software, from APIs to Linux
          systems.
        </p>
        <div className="hero-actions">
          <a className="button-primary" href="#projects">
            View my work <Arrow diagonal={false} />
          </a>
          <a className="button-secondary" href={profile}>
            GitHub <Arrow />
          </a>
        </div>
      </div>
      <GitHubOverview
        repositories={repositories}
        status={status}
        activeLanguage={activeLanguage}
        onLanguageSelect={onLanguageSelect}
      />
    </section>
  );
}

function SectionHeader({ id, title, link }) {
  return (
    <div className="section-heading">
      <h2 id={id}>
        {title}
        <span>.</span>
      </h2>
      {link}
    </div>
  );
}

function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="work-title">
      <SectionHeader
        id="work-title"
        title="Selected work"
        link={
          <a className="subtle-link" href={`${profile}?tab=repositories`}>
            All on GitHub <Arrow />
          </a>
        }
      />
      <div className="project-grid">
        {projects.map((project) => (
          <SpotlightSurface className="project-card" key={project.id} id={project.id}>
            <div className="project-heading">
              <span className="mono project-category">{project.category}</span>
              <a
                className="project-arrow"
                href={project.href}
                aria-label={`${project.link} for ${project.title}`}
              >
                <Arrow />
              </a>
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <ul className="tag-list" aria-label={`${project.title} technologies`}>
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </SpotlightSurface>
        ))}
      </div>
      <p className="lab-note">
        Explore some of the underlying engineering concepts in my{' '}
        <a href="lab.html#laboratory">
          interactive lab <Arrow />
        </a>
      </p>
    </section>
  );
}

function Skills({ repositories, onLanguageSelect }) {
  const languages = new Set(repositories.map((repo) => repo.language));
  return (
    <section className="section" id="skill-explorer" aria-labelledby="skills-title">
      <SectionHeader id="skills-title" title="Technical skills" />
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.name}>
            <h3>{group.name}</h3>
            <ul className="skill-list">
              {group.skills.map((skill) => {
                const language = skill === 'Docker' ? 'Dockerfile' : skill;
                return languages.has(language) ? (
                  <li className="skill-link" key={skill}>
                    <a
                      href="#github"
                      onClick={() => onLanguageSelect(language)}
                      aria-label={`Browse ${skill} projects on GitHub`}
                    >
                      {skill}
                      <Arrow />
                    </a>
                  </li>
                ) : (
                  <li key={skill}>{skill}</li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function RepositoryIndex({ repositories, status, filter, setFilter }) {
  const { query, language, expanded } = filter;
  const searchRef = useRef(null);
  const deferredQuery = useDeferredValue(query);
  const languages = languageStats(repositories)
    .map(([name]) => name)
    .sort();
  const selected = languages.includes(language) ? language : '';
  const filtered = repositories.filter((repo) => {
    const searchable =
      `${repo.name} ${repo.description || ''} ${repo.language || ''}`.toLowerCase();
    return (
      searchable.includes(deferredQuery.trim().toLowerCase()) &&
      (!selected || (repo.language || 'Other') === selected)
    );
  });
  const visible = expanded ? filtered : filtered.slice(0, 6);
  useEffect(() => {
    function shortcut(event) {
      if (
        event.key !== '/' ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.target.closest?.('input, textarea, select, [contenteditable]')
      )
        return;
      event.preventDefault();
      searchRef.current?.focus();
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);
  return (
    <section className="section" id="github" aria-labelledby="github-title">
      <SectionHeader
        id="github-title"
        title="GitHub repositories"
        link={
          <a className="subtle-link" href={profile}>
            @aminekell <Arrow />
          </a>
        }
      />
      <div className="repo-toolbar">
        <label className="search-field">
          <span className="sr-only">Search repositories</span>
          <span aria-hidden="true" className="search-symbol">
            ⌕
          </span>
          <input
            ref={searchRef}
            type="search"
            value={query}
            onChange={(event) => {
              setFilter((current) => ({ ...current, query: event.target.value, expanded: false }));
            }}
            placeholder="Search repositories"
          />
          <kbd aria-hidden="true">/</kbd>
        </label>
        <label className="language-field">
          <span className="sr-only">Primary language</span>
          <select
            value={selected}
            onChange={(event) => {
              setFilter((current) => ({
                ...current,
                language: event.target.value,
                expanded: false,
              }));
            }}
          >
            <option value="">All languages</option>
            {languages.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="repo-meta">
        <div className="repo-results-meta">
          <span role="status">
            {filtered.length} of {repositories.length} repositories
          </span>
          {(query || selected) && (
            <button
              className="clear-filters"
              type="button"
              onClick={() => setFilter({ query: '', language: '', expanded: false })}
            >
              Clear <span aria-hidden="true">×</span>
            </button>
          )}
        </div>
        <span className="connection" data-state={status}>
          <i />
          {status === 'live' ? 'Live from GitHub' : 'Saved public index'}
        </span>
      </div>
      <div className="repository-grid" aria-busy={query !== deferredQuery}>
        {visible.map((repo) => (
          <SpotlightSurface className="repository-card" key={repo.name}>
            <a className="repo-name" href={repo.html_url}>
              {repo.name}
              <Arrow />
            </a>
            <p>{repo.description || 'Explore the source and project documentation.'}</p>
            <span className="repo-language">
              <span
                className="language-dot"
                style={{
                  background: languageColors[repo.language || 'Other'] || languageColors.Other,
                }}
              />
              {repo.language || 'Other'}
            </span>
          </SpotlightSurface>
        ))}
        {!visible.length && (
          <p className="empty-state">
            No matching repositories. Try a different search or language.
          </p>
        )}
      </div>
      {filtered.length > 6 && (
        <button
          className="show-more"
          type="button"
          onClick={() => setFilter((current) => ({ ...current, expanded: !current.expanded }))}
        >
          {expanded ? 'Show fewer repositories' : `View all ${filtered.length} repositories`}{' '}
          <span aria-hidden="true">{expanded ? '↑' : '↓'}</span>
        </button>
      )}
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <SectionHeader id="contact-title" title="Let's connect" />
      <p>
        Open to conversations about software engineering, interesting projects and opportunities.
      </p>
      <div className="hero-actions">
        <a className="button-primary" href={linkedin}>
          LinkedIn <Arrow />
        </a>
        <a className="button-secondary" href={profile}>
          GitHub <Arrow />
        </a>
      </div>
    </section>
  );
}

function useSectionMotion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('section-entered');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08 },
    );
    document.querySelectorAll('main > .section').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
}

export function Portfolio() {
  useSectionMotion();
  const { repositories, status } = useRepositories();
  const { theme, toggle } = useTheme();
  const [filter, setFilter] = useState({ query: '', language: '', expanded: false });
  function selectLanguage(language) {
    setFilter({ query: '', language, expanded: false });
  }
  return (
    <div className="portfolio" data-theme={theme}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header theme={theme} toggleTheme={toggle} />
      <main className="shell" id="main">
        <Hero
          repositories={repositories}
          status={status}
          activeLanguage={filter.language}
          onLanguageSelect={selectLanguage}
        />
        <Projects />
        <Skills repositories={repositories} onLanguageSelect={selectLanguage} />
        <RepositoryIndex
          repositories={repositories}
          status={status}
          filter={filter}
          setFilter={setFilter}
        />
        <Contact />
      </main>
      <footer className="shell footer">
        <span>Amine Kella</span>
        <span>
          Built with React ·{' '}
          <a href={`${profile}/aminekell`}>
            Source code <Arrow />
          </a>
        </span>
        <a href="#main">Back to top ↑</a>
      </footer>
    </div>
  );
}
