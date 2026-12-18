import { readFile, writeFile } from 'node:fs/promises';
import { renderPortfolio, projectsData } from '../node_modules/.cache/portfolio-ssr/entry-server.js';

const indexFile = new URL('../dist/index.html', import.meta.url);
const html = await readFile(indexFile, 'utf8');
const mount = '<div id="root"></div>';
if (!html.includes(mount)) throw new Error('Portfolio mount point missing from the built HTML');

function insertContent(template, pathname) {
  return template.replace(mount, () =>
    '<div id="root" data-prerendered>' + renderPortfolio(pathname) + '</div>',
  );
}

function escapeHtml(text) {
  return text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

const homeUrl = 'https://kaleem.vercel.app/';
function buildCasePage(project) {
  const { path, description, previews } = project.caseStudy;
  const canonical = new URL(path, homeUrl).href;
  const title = `${project.title} Case Study | Kaleem Ullah`;
  const image = previews.find(({ device }) => device === 'Desktop') ?? previews[0];
  const imageUrl = new URL(image.file, homeUrl).href;
  const imageAlt = `${image.device} screenshot of the ${project.title} homepage`;
  const projectSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    url: canonical,
    name: title,
    description,
    image: imageUrl,
    isPartOf: { '@id': homeUrl + '#website' },
    author: { '@type': 'Person', '@id': homeUrl + '#person', name: 'Kaleem Ullah' },
  };

  const caseHtml = html
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
    .replace(/(<link rel="canonical" href=")[^"]*/g, (_, start) => start + canonical)
    .replace(/(<meta (?:name|property)="(?:description|(?:og|twitter):description)" content=")[^"]*/g, (_, start) => start + escapeHtml(description))
    .replace(/(<meta (?:name|property)="(?:og|twitter):title" content=")[^"]*/g, (_, start) => start + escapeHtml(title))
    .replace(/(<meta property="og:url" content=")[^"]*/g, (_, start) => start + canonical)
    .replace(/(<meta (?:name|property)="(?:og|twitter):image" content=")[^"]*/g, (_, start) => start + imageUrl)
    .replace(/(<meta (?:name|property)="(?:og|twitter):image:alt" content=")[^"]*/g, (_, start) => start + escapeHtml(imageAlt))
    .replace(/(<meta property="og:image:type" content=")[^"]*/g, (_, start) => start + 'image/webp')
    .replace(/(<meta property="og:image:width" content=")[^"]*/g, (_, start) => start + image.width)
    .replace(/(<meta property="og:image:height" content=")[^"]*/g, (_, start) => start + image.height)
    .replace(/(<script type="application\/ld\+json">)[\s\S]*?(<\/script>)/, (_, start, end) => start + JSON.stringify(projectSchema).replaceAll('<', '\\u003c') + end);

  return writeFile(new URL(`../dist${path}.html`, import.meta.url), insertContent(caseHtml, path));
}

await Promise.all([
  writeFile(indexFile, insertContent(html, '/')),
  ...projectsData.filter(({ caseStudy }) => caseStudy).map(buildCasePage),
]);
