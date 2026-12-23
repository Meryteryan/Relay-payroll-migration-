const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
test('standalone contains exact hash-pinned CSS/scripts, no external asset URLs or network connections',()=>{
 const file=fs.readFileSync(path.join(root,'relay-v02.html'),'utf8');
 const scripts=[...file.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
 const style=file.match(/<style>([\s\S]*?)<\/style>/)[1];
 assert.equal(scripts.length,3);
 for(const [index,name] of ['fixtures/v02/development.js','v02/core.js','v02/ui.js'].entries())assert.equal(scripts[index],fs.readFileSync(path.join(root,name),'utf8'));
 assert.equal(style,fs.readFileSync(path.join(root,'v02/style.css'),'utf8'));
 for(const s of [style,...scripts])assert.ok(file.includes("'sha256-"+crypto.createHash("sha256").update(s).digest("base64")+"'"));
 assert.ok(file.includes("connect-src 'none'"));assert.equal(/<script[^>]*src=|<link[^>]*href=/.test(file),false);
 const context=vm.createContext({window:{},crypto:crypto.webcrypto,TextEncoder,TextDecoder});vm.runInContext(scripts[0],context);vm.runInContext(scripts[1],context);assert.equal(context.window.RELAY_FIXTURES.length,12);assert.equal(context.Relay.FIELDS.length,8);
});
test('all UI DOM IDs referenced in code exist, no duplicate IDs',()=>{
 const html=fs.readFileSync(path.join(root,'v02/index.html'),'utf8');
 const ui=fs.readFileSync(path.join(root,'v02/ui.js'),'utf8');
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
 assert.equal(new Set(ids).size,ids.length);
 for(const match of ui.matchAll(/\$\("([^"]+)"\)/g))assert.ok(ids.includes(match[1]),match[1]);
});
test('UI handler regression: invalidating approval hides export and clears stale success text',async()=>{
 // Minimal DOM doubles exercise handlers, not browser rendering or actual downloads.
 const elements=new Map();
 const element=()=>({files:[],checked:false,hidden:true,disabled:false,value:'',textContent:'',className:'',handlers:{},append(){},replaceChildren(){},setAttribute(){},addEventListener(event,fn){this.handlers[event]=fn}});
 const get=id=>{if(!elements.has(id))elements.set(id,element());return elements.get(id)};
 const R=require('../v02/core.js');
 const fixture=require('../fixtures/v02/development.json').find(x=>x.id==='clean');
 const context=vm.createContext({window:{Relay:R,RELAY_FIXTURES:[fixture]},document:{getElementById:get,createElement:element},structuredClone,Intl});
 vm.runInContext(fs.readFileSync(path.join(root,'v02/ui.js'),'utf8'),context);
 get('fixture').value='clean';get('loadFixture').handlers.click();
 for(let i=0;i<200&&get('loadBadge').textContent!=='Loaded';i++)await new Promise(r=>setTimeout(r,5));
 assert.equal(get('loadBadge').textContent,'Loaded');
 for(const id of ['attSynthetic','attScope','attIndependent','attSemantics']){get(id).checked=true;get(id).handlers.change()}
 assert.equal(get('approve').disabled,false);
 await get('approve').handlers.click();
 assert.equal(get('resultBadge').textContent,'Ready for review');
 assert.equal(get('resultsPanel').hidden,false);
 assert.equal(get('downloadReview').disabled,false);
 assert.match(get('reviewMessage').textContent,/Review was bound/);
 get('attScope').checked=false;get('attScope').handlers.change();
 assert.equal(get('reviewBadge').textContent,'Not confirmed');
 assert.equal(get('resultsPanel').hidden,true);
 assert.equal(get('downloadReview').disabled,true);
 assert.equal(get('approve').disabled,true);
 assert.equal(get('reviewMessage').textContent,'');
 assert.equal(get('reviewMessage').className,'feedback ');
});
test('guided cases and manual-only start preserve mapping isolation and show separate fictional evidence',async()=>{
 const elements=new Map();
 const element=()=>({files:[],checked:false,hidden:true,disabled:false,value:'',textContent:'',className:'',handlers:{},children:[],append(...xs){this.children.push(...xs)},replaceChildren(...xs){this.children=xs},setAttribute(){},addEventListener(event,fn){this.handlers[event]=fn}});
 const get=id=>{if(!elements.has(id))elements.set(id,element());return elements.get(id)};
 const R=require('../v02/core.js'),fixtures=require('../fixtures/v02/development.json');
 const context=vm.createContext({window:{Relay:R,RELAY_FIXTURES:fixtures},document:{getElementById:get,createElement:element,createTextNode:s=>s},structuredClone,Intl,TextDecoder});
 vm.runInContext(fs.readFileSync(path.join(root,'v02/ui.js'),'utf8'),context);
 await get('quickClean').handlers.click();
 assert.equal(get('mappingStat').textContent,'8/8');
 assert.match(get('sourcePreview').value,/Staff Key/);
 assert.match(get('controlPreview').value,/SYN-CONTROL/);
 assert.equal(get('evidencePanel').hidden,false);
 get('manualMode').checked=true;get('manualMode').handlers.change();
 assert.equal(get('mapPanel').hidden,true);
 await get('quickClean').handlers.click();
 assert.equal(get('mappingStat').textContent,'0/8');
 assert.equal(get('rerunRules').disabled,true);
 assert.equal(get('modelPanel').hidden,true);
 get('rerunRules').handlers.click();
 assert.equal(get('mappingStat').textContent,'0/8');
 assert.equal(get('mapRows').children.every(tr=>tr.children[1].children[0].value===''),true);
 get('manualMode').checked=false;get('manualMode').handlers.change();
 await get('quickOffset').handlers.click();
 assert.equal(get('mappingStat').textContent,'8/8');
 assert.equal(get('modelPanel').hidden,false);
 for(const id of ['attSynthetic','attScope','attIndependent','attSemantics']){get(id).checked=true;get(id).handlers.change()}
 await get('approve').handlers.click();
 assert.equal(get('resultBadge').textContent,'Blocked');
 assert.equal(get('downloadReview').disabled,true);
 assert.equal(get('findingCount').textContent,'4');
});
