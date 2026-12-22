const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const ctx = vm.createContext({ Intl });
vm.runInContext(script, ctx);
const run = code => vm.runInContext(code, ctx);

test('clean sample passes and all five controls match', () => {
  assert.equal(run('evaluate(parseCSV(CLEAN),autoMap(parseCSV(CLEAN).headers).m,SAMPLECTRL,true,"2026-09-30").passed'),true);
  assert.equal(run('evaluate(parseCSV(CLEAN),autoMap(parseCSV(CLEAN).headers).m,SAMPLECTRL,true,"2026-09-30").reconciliation.filter(x=>x.delta===0).length'),5);
});
test('exception sample detects 6 findings including $500 net mismatch', () => {
  const result=run('evaluate(parseCSV(ISSUES),autoMap(parseCSV(ISSUES).headers).m,SAMPLECTRL,true,"2026-09-30")');
  assert.equal(result.passed,false);
  assert.equal(result.issues.length,6);
  assert.equal(result.reconciliation.find(x=>x.field==='ytd_net').delta,-50000);
});
test('unfamiliar headers require explicit mapping', () => {
  assert.equal(run('Object.values(autoMap(parseCSV(CHALLENGE).headers).m).every(x=>x===null)'),true);
  assert.equal(run('(()=>{const d=parseCSV(CHALLENGE),m=Object.fromEntries(FIELDS.map((f,i)=>[f.k,d.headers[i]]));return evaluate(d,m,SAMPLECTRL,true,"2026-09-30").passed})()'),true);
});
test('mapping confirmation and independent controls are required', () => {
  assert.equal(run('evaluate(parseCSV(CLEAN),autoMap(parseCSV(CLEAN).headers).m,SAMPLECTRL,false,"2026-09-30").passed'),false);
  assert.equal(run('evaluate(parseCSV(CLEAN),autoMap(parseCSV(CLEAN).headers).m,{...SAMPLECTRL,ytd_net:""},true,"2026-09-30").passed'),false);
});
test('duplicate and missing mappings are blocked', () => {
  assert.equal(run('(()=>{const d=parseCSV(CLEAN),m=autoMap(d.headers).m;m.ytd_net=m.ytd_gross;return evaluate(d,m,SAMPLECTRL,true,"2026-09-30").passed})()'),false);
  assert.equal(run('(()=>{const d=parseCSV(CLEAN),m=autoMap(d.headers).m;m.ytd_net=null;return evaluate(d,m,SAMPLECTRL,true,"2026-09-30").passed})()'),false);
});
test('CSV parser handles quoted values and rejects malformed rows', () => {
  assert.equal(run('parseCSV(\'A,B\\n"hello, world",2\').rows[0][0]'),'hello, world');
  assert.throws(()=>run('parseCSV("A,B\\n1")'));
});
test('AI mapping JSON rejects unknown source headers', () => {
  assert.throws(()=>run('(()=>{const d=parseCSV(CLEAN),m=autoMap(d.headers).m;m.ytd_net="fake";return verifyAI(JSON.stringify({mapping:m}),d.headers)})()'));
  assert.equal(run('(()=>{const d=parseCSV(CLEAN),m=autoMap(d.headers).m;return verifyAI(JSON.stringify({mapping:m}),d.headers).mapping.employee_id})()'),'Worker ID');
});
test('currency parser uses exact cents and rejects ambiguous amounts', () => {
  assert.equal(run('cents("$1,234.56")'),123456);
  assert.equal(run('cents("1.234")'),null);
  assert.equal(run('cents("")'),null);
});
