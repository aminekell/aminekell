const results = document.querySelector('#repo-results');
const search = document.querySelector('#repo-search');
const language = document.querySelector('#repo-language');
const status = document.querySelector('#repo-status');
const count = document.querySelector('#repo-count');
let repositories = [];

function render() {
  const query = search.value.trim().toLowerCase();
  const filtered = repositories.filter(repo => {
    const terms = `${repo.name} ${repo.description ?? ''} ${repo.language ?? ''}`.toLowerCase();
    return terms.includes(query) && (!language.value || repo.language === language.value);
  });
  count.textContent = `${filtered.length} of ${repositories.length} public repositories`;
  results.replaceChildren();
  for (const repo of filtered) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = repo.html_url;
    link.textContent = `${repo.name} ↗`;
    const description = document.createElement('p');
    description.textContent = repo.description || 'Explore the source and project documentation.';
    const meta = document.createElement('small');
    meta.textContent = repo.language || 'No primary language';
    item.append(link, description, meta);
    results.append(item);
  }
  if (!filtered.length) {
    const empty = document.createElement('li');
    empty.textContent = 'No repositories match. Try another search or language.';
    results.append(empty);
  }
}

function loadIndex(data) {
  repositories = data.filter(repo => !repo.private && !repo.fork &&
    typeof repo.name === 'string' && repo.html_url === `https://github.com/aminekell/${repo.name}`);
  const selected = language.value;
  language.replaceChildren(new Option('All languages', ''));
  const languages = [...new Set(repositories.map(repo => repo.language).filter(Boolean))].sort();
  for (const value of languages) language.add(new Option(value, value));
  if (languages.includes(selected)) language.value = selected;
  document.querySelector('.repo-terminal__controls').hidden = false;
  render();
}

search.addEventListener('input', render);
language.addEventListener('change', render);

async function loadRepositories() {
  try {
    const snapshot = await fetch('./github-repositories.json');
    if (!snapshot.ok) throw new Error('Snapshot unavailable');
    loadIndex(await snapshot.json());
  } catch {
    status.textContent = 'Repository index unavailable. Visit GitHub below.';
  }
  try {
    const data = [];
    let page = 1;
    while (true) {
      const response = await fetch(`https://api.github.com/users/aminekell/repos?per_page=100&sort=updated&page=${page}`, {
        signal: AbortSignal.timeout(7500),
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!response.ok) throw new Error('GitHub unavailable');
      const entries = await response.json();
      if (!Array.isArray(entries)) throw new Error('Invalid repository response');
      data.push(...entries);
      if (entries.length < 100) break;
      page += 1;
    }
    loadIndex(data);
    status.textContent = 'Live from GitHub';
  } catch {
    if (repositories.length) status.textContent = 'Saved public repository index · live GitHub unavailable';
  }
}

loadRepositories();
