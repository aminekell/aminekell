const steps = {
  client: {
    description: 'A browser sends an HTTP request to fetch the projects.',
    href: '#hirepath-work',
    project: 'HirePath',
  },
  gateway: {
    description: 'A reverse proxy handles HTTPS and routes the request to the service.',
    href: 'https://github.com/aminekell/Inception',
    project: 'Inception',
  },
  service: {
    description: 'The API validates the request and runs the application logic.',
    href: '#hirepath-work',
    project: 'HirePath',
  },
  data: {
    description: 'The service reads data from storage and returns it as a response.',
    href: 'https://github.com/aminekell/Inception',
    project: 'Inception',
  },
};

const nodes = document.querySelectorAll('.trace-node');
const description = document.querySelector('#trace-description');
const source = document.querySelector('#trace-source');

for (const node of nodes) {
  node.addEventListener('click', () => {
    const step = steps[node.dataset.step];
    for (const item of nodes) {
      item.setAttribute('aria-pressed', String(item === node));
    }
    description.textContent = step.description;
    source.href = step.href;
    source.textContent = `Related project · ${step.project} →`;
  });
}
