import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile, stat} from 'node:fs/promises';
import {projects} from './projects.mjs';
for (const slug of ['index', 'cv', ...projects.map(p=>p.slug)]) {
  test(slug+' has accessible landmarks and valid local references',async()=>{
    const html=await readFile('dist/'+slug+'.html','utf8');
    assert.equal(html.match(/<h1\b/g)?.length,1);
    assert.ok(html.includes('<main id="main"'));
    for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
      if (/^(https:|mailto:)/.test(url)) continue;
      const [file,id]=url.split('#');
      const path='dist/'+(file==='./'?'index.html':file||slug+'.html');
      assert.ok((await stat(path)).size, path);
      if(id) assert.ok((await readFile(path,'utf8')).includes('id="'+id+'"'),url);
    }
  });
}

test('GitHub Pages serves the homepage and CV directly', async()=>{
  const html = await readFile('dist/index.html','utf8');
  assert.doesNotMatch(html, /http-equiv=["']refresh/i);
  assert.ok(html.includes('src="assets/desk.webp"'));
  const download = html.match(/href="(assets\/[^"]+\.pdf)" download=/);
  assert.ok(download);
  const pdf = await readFile('dist/'+download[1]);
  assert.equal(pdf.subarray(0,5).toString(), '%PDF-');
});

test('HirePath credits the five-person team across the portfolio', async()=>{
  for (const slug of ['index','hirepath','cv']) {
    const html = await readFile('dist/'+slug+'.html','utf8');
    assert.match(html, /Team of 5/);
  }
  const project = projects.find(p=>p.slug==='hirepath');
  for (const copy of Object.values(project)) {
    if (typeof copy==='string') assert.doesNotMatch(copy,/\bI (built|implemented|added|used|checked)\b/);
  }
});
