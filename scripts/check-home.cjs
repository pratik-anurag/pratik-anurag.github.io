const fs = require('node:fs');
const assert = require('node:assert/strict');
const path = require('node:path');
const html = fs.readFileSync('out/index.html','utf8');
const sections = ['aria-labelledby="intro-title"','id="work"','id="experience"','aria-labelledby="writing-title"','aria-labelledby="personal-title"'];
const positions = sections.map(marker=>{ const position=html.indexOf(marker); assert.ok(position>=0,`Missing section: ${marker}`);return position; });
assert.deepEqual(positions,[...positions].sort((a,b)=>a-b));
assert.match(html,/<h1 id="intro-title">Pratik Anurag<\/h1>/);
assert.equal((html.match(/class="featured-work"/g)||[]).length,2);
const projectCount=JSON.parse(fs.readFileSync('content/projects.json','utf8')).length;
assert.equal((html.match(/class="compact-work"/g)||[]).length,projectCount-2);
const intro = html.slice(positions[0],html.indexOf('</section>',positions[0]));
assert.equal((html.match(/<canvas\b/g)||[]).length,1);
assert.ok(intro.includes('<canvas'),'City scene must be contained in the intro');
assert.ok(!html.includes('class="sky-toggle'),'No floating effect control');
const controls=html.match(/<div class="display-controls"[\s\S]*?<\/div>/)[0];
for(const name of ['theme-toggle','effect-toggle']) {
  const button=controls.match(new RegExp(`<button[^>]*class="${name}"[^>]*>([\\s\\S]*?)<\\/button>`));
  assert.ok(button,`Missing ${name}`);
  assert.ok(button[0].includes('aria-label='));
  assert.equal(button[1].replace(/<[^>]*>/g,''),'','Control must remain icon-only');
}
for(const name of ['esplain','arpkit']) {
  const bytes=fs.readFileSync(`public/images/projects/${name}-demo.jpg`);
  assert.ok(fs.existsSync(`out/images/projects/${name}-demo.jpg`),'Preview image must be exported');
  assert.equal(bytes[0],0xff);assert.equal(bytes[1],0xd8);
}
for(const match of html.matchAll(/href="(\/[^"?#]*)[^"]*"/g)) {
  const href=match[1];
  if(href.startsWith('/_next/')) continue;
  const local=path.join('out',href);
  assert.ok(fs.existsSync(local)||fs.existsSync(path.join(local,'index.html')),`Broken exported link: ${href}`);
}
console.log('Homepage: section order, four projects, actual preview images, hero-contained canvas, icon controls, and local links passed.');
