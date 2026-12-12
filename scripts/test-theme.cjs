const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

function load(path, imports = {}) {
  const output = ts.transpileModule(fs.readFileSync(path, 'utf8'), {
    compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020}
  }).outputText;
  const module = {exports: {}};
  vm.runInNewContext(output, {module, exports: module.exports, require: name => {
    if (!(name in imports)) throw Error(`Unexpected import ${name}`);
    return imports[name];
  }});
  return module.exports;
}
const {resolveTheme, themeBootstrap, THEME_STORAGE_KEY} = load('lib/theme.ts');
for (const [saved, systemDark, expected] of [
  [null,true,'dark'], [null,false,'light'], ['dark',false,'dark'],
  ['light',true,'light'], ['invalid',true,'dark'], ['',false,'light']
]) test(`Theme preference: ${saved} / system dark=${systemDark}`, () => {
  assert.equal(resolveTheme(saved, systemDark), expected);
});

for (const blocked of [false,true]) test(`First-paint bootstrap works with storage ${blocked ? 'blocked' : 'available'}`, () => {
  for (const systemDark of [true,false]) {
    const document = {documentElement: {dataset: {}}};
    vm.runInNewContext(themeBootstrap, {
      document,
      window: {matchMedia: () => ({matches: systemDark})},
      localStorage: {getItem(key) { assert.equal(key, THEME_STORAGE_KEY); if(blocked) throw Error('blocked'); return 'light'; }}
    });
    assert.equal(document.documentElement.dataset.theme, blocked && systemDark ? 'dark' : 'light');
  }
});

const css = fs.readFileSync('app/globals.css','utf8');
const dark = css.match(/\/\* Theme-aware[\s\S]*?:root\s*\{([^}]+)\}/)[1];
const light = css.match(/:root\[data-theme="light"\]\s*\{([^}]+)\}/)[1];
const token = (source,name) => source.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`))[1];
function luminance(hex) {
  const channels = hex.match(/[a-f0-9]{2}/gi).map(x=>parseInt(x,16)/255).map(x=>x<=.04045 ? x/12.92 : ((x+.055)/1.055)**2.4);
  return channels[0]*.2126+channels[1]*.7152+channels[2]*.0722;
}
const contrast = (a,b) => (Math.max(luminance(a),luminance(b))+.05)/(Math.min(luminance(a),luminance(b))+.05);
test('YipitData uses the requested exact color in both themes without decoration',()=>{
  assert.equal(token(dark,'company-yipitdata'),'#0a3740');
  for(const background of ['#f6fafe','#e9e6f0','#f5c6b4','#e99a83']) assert.ok(contrast(token(light,'company-yipitdata'),background)>=4.5);
  const rule=css.match(/\.company-name--yipitdata,\s*\.hero-kicker \.company-name--yipitdata\s*\{([^}]+)\}/)[1];
  assert.ok(!/background|text-decoration/.test(rule));
  assert.equal(token(light,'company-yipitdata'),'#0a3740');
});
test('Light-mode copy and secondary labels meet 4.5:1 on reading surfaces',()=>{
  for(const name of ['text','text-soft','company-phonepe','team-accent']) {
    for(const background of ['#f6fafe','#ffffff','#e9e6f0']) assert.ok(contrast(token(light,name),background)>=4.5,`${name} on ${background}`);
  }
});

const city = load('lib/city-scene.ts');
const {drawSunset} = load('lib/sunset-scene.ts', {'@/lib/city-scene':city});
function draw(w,h,time,moving) {
  const trace=[];
  const context=new Proxy({}, {
    set(_,key,value) { trace.push([key,typeof value === 'object' ? 'gradient' : value]); return true; },
    get(_,key) { return (...args)=>{
      for(const arg of args) if(typeof arg === 'number') assert.ok(Number.isFinite(arg));
      trace.push([key,...args]);
      if(String(key).includes('Gradient')) return {addColorStop() {}};
    }; }
  });
  drawSunset(context,w,h,time,moving);
  return trace;
}
test('Paused sunset is static across timestamps',()=>{
  assert.deepEqual(draw(1200,900,0,false),draw(1200,900,12000,false));
});
test('Cloud motion changes the scene without changing page state',()=>{
  assert.notDeepEqual(draw(1200,900,0,true),draw(1200,900,12000,true));
});
test('Sunset and city draw at narrow mobile and wide desktop sizes',()=>{
  for(const [w,h] of [[320,568],[390,844],[1440,900],[2560,1440]]) assert.ok(draw(w,h,0,false).length>100);
});
