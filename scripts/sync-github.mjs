import { writeFile } from 'node:fs/promises';

const user = 'aminekell';
const profile = `https://github.com/${user}`;
const headers = { Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

try {
  const repositories = [];
  let page = 1;
  while (true) {
    const response = await fetch(
      `https://api.github.com/users/${user}/repos?per_page=100&sort=updated&page=${page}`,
      { headers, signal: AbortSignal.timeout(10000) },
    );
    if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
    const entries = await response.json();
    if (!Array.isArray(entries)) throw new Error('GitHub returned invalid repository data');
    for (const repo of entries) {
      if (
        !repo.private &&
        !repo.fork &&
        typeof repo.name === 'string' &&
        repo.html_url === `${profile}/${repo.name}`
      ) {
        const { name, description, language, html_url, pushed_at } = repo;
        repositories.push({ name, description, language, html_url, pushed_at });
      }
    }
    if (entries.length < 100) break;
    page += 1;
  }
  await writeFile(
    new URL('../portfolio/github-repositories.json', import.meta.url),
    JSON.stringify(repositories, null, 2) + '\n',
  );
  console.log(`Refreshed ${repositories.length} public GitHub repositories.`);
} catch (error) {
  console.warn(`Using the existing public GitHub snapshot: ${error.message}`);
}
