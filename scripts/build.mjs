/** Build the React homepage and stage the static portfolio and laboratory. */
import {readFile, readdir, stat, mkdir, rm, cp, writeFile} from 'node:fs/promises';
import {resolve, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
import {build} from 'esbuild';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const source=resolve(root,'portfolio');
const files=await readdir(source,{recursive:true,withFileTypes:true});
const pages=['index.html','lab.html'];
const entryFiles=[
 '.gitkeep', ...pages, 'portfolio.css',
 'vendor/three.module.js', 'vendor/THREE-LICENSE.txt',
 'fieldwork.css', 'fieldwork.js', 'field-map.js', 'simulations.js', 'lab-renderer.js', 'fallback-map.svg',
];
const filePaths=files.filter(f=>f.isFile()).map(f=>resolve(f.parentPath,f.name))
 .filter(file=>entryFiles.some(name=>file===resolve(source,name))||file.startsWith(resolve(source,'fonts')+'/'));
for(const required of entryFiles) {
 if(!filePaths.includes(resolve(source,required)))throw new Error(`Missing site file: ${required}`);
}
for(const file of filePaths.filter(f=>f.endsWith('.js'))) {
 const result=spawnSync(process.execPath,['--check',file],{encoding:'utf8'});
 if(result.status!==0)throw new Error(result.stderr);
 const content=await readFile(file,'utf8');
 for(const match of content.matchAll(/(?:from\s*|import\s*\()\s*['"](\.{1,2}\/[^'"]+)['"]/g)) {
  await stat(resolve(dirname(file),match[1]));
 }
}
for(const stylesheet of filePaths.filter(f=>f.endsWith('.css'))){
const css=await readFile(stylesheet,'utf8');
for(const match of css.matchAll(/url\(\s*(?:(["'])([\s\S]*?)\1|([^\)\s]+))\s*\)/g)) {
 const ref=match[2]||match[3];
 if(/^(https?:|data:|#)/.test(ref))continue;
 await stat(resolve(dirname(stylesheet),ref));
}
}
for(const page of pages) {
 const html=await readFile(resolve(source,page),'utf8');
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 if(new Set(ids).size!==ids.length)throw new Error(`Duplicate HTML id in ${page}`);
 for(const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
  const ref=match[1];if(/^(https?:|data:)/.test(ref))continue;
  if(page==='index.html' && ref==='portfolio-app.js')continue;
  if(ref.startsWith('/'))throw new Error(`Root-relative asset breaks project Pages: ${ref}`);
  await stat(resolve(source,ref));
 }
 if(page==='lab.html') {
  const app=await readFile(resolve(source,'fieldwork.js'),'utf8');
  for(const match of app.matchAll(/\$\('([^']+)'\)/g))if(!ids.includes(match[1]))throw new Error(`Missing DOM target ${match[1]}`);
 }
}
const dist=resolve(root,'dist');await rm(dist,{recursive:true,force:true});await mkdir(dist);
for(const file of filePaths){
 const destination=resolve(dist,file.slice(source.length+1));
 await mkdir(dirname(destination),{recursive:true});await cp(file,destination);
}
await build({
 entryPoints: [resolve(source, 'portfolio-client.jsx')],
 outfile: resolve(dist, 'portfolio-app.js'),
 bundle: true,
 format: 'esm',
 minify: true,
 define: {'process.env.NODE_ENV': '"production"'},
});
const renderer = resolve(dist, 'render-portfolio.mjs');
await build({
 entryPoints: [resolve(root, 'scripts/render-portfolio.jsx')],
 outfile: renderer,
 bundle: true,
 platform: 'node',
 format: 'esm',
 packages: 'external',
 define: {'process.env.NODE_ENV': '"production"'},
});
const {markup}=await import(pathToFileURL(renderer).href);
const home=resolve(dist,'index.html');
const template=await readFile(home,'utf8');
await writeFile(home,template.replace('<!-- PORTFOLIO_CONTENT -->',markup));
await rm(renderer);
const bytes=(await Promise.all([...filePaths.map(file=>resolve(dist,file.slice(source.length+1))),resolve(dist,'portfolio-app.js')].map(async file=>(await stat(file)).size))).reduce((a,b)=>a+b,0);
console.log(`React homepage rendered and bundled. Static build validated: ${(filePaths.length+1)} files, ${bytes.toLocaleString()} bytes. Output: dist/`);
