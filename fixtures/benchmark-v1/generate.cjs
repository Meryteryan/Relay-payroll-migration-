/* Candidate benchmark authoring only. Never import this file or reference/ into a proposal generator. */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const out=__dirname,root=path.resolve(out,'../..');
const keys=['employee_id','employment_status','work_state','pay_frequency','ytd_gross','ytd_employee_tax','ytd_deductions','ytd_net'];
const money=keys.slice(4);
const meanings=[
 ['Stable fictional worker identifier.','Current synthetic individual identifier, unchanged across the scoped report.'],
 ['Active or terminated at the agreed cutoff, including former paid workers.','Employment lifecycle status at the snapshot date.'],
 ['US state of work at cutoff, not residence.','Declared single work jurisdiction at the agreed snapshot.'],
 ['Payroll frequency at cutoff.','Regular payroll schedule as of the scoped snapshot.'],
 ['Cumulative cash earnings before employee taxes and deductions for completed YTD check dates; not taxable wages.','Year-to-date paid cash gross, before employee withholdings. Not a tax base.'],
 ['YTD employee-side taxes actually withheld; not employer tax.','Cumulative taxes retained from the worker’s cash wages in the check-date window.'],
 ['YTD employee cash deductions excluding taxes; not employer contributions.','Non-tax deductions taken from employee cash pay over the scoped year to date.'],
 ['Net cash wages paid within scoped YTD check dates after employee taxes and deductions.','Cumulative employee take-home cash after employee tax and non-tax deductions. Excluding reimbursements; excluding noncash.']
];
// All layouts authored against the canonical dictionary, not copied from development fixtures/provider exports.
const familySpecs=[
 {headers:['Worker ID','Worker status','Work jurisdiction','Pay schedule','Gross wages YTD','Employee tax withheld YTD','Employee deductions YTD','Net pay YTD'],seed:'missing-worker'},
 {headers:['Roster anchor','Service marker','Duty territory','Cycle rhythm','Paid earnings rollup','Worker tax retention','Nonlevy cash reductions','Cash disbursed rollup'],seed:'offset'},
 {headers:['Worker ref','Emp stat','Job st','Pay freq','Cash gr YR','EE levy YR','EE cut YR','Cash out YR'],extra:[['Unit band','Fictional category for grouping; outside payroll migration fields.','Blue']],seed:'undefined-net'},
 {headers:['Member handle','Engagement phase','Work region','Compensation interval','Cumulative paid earnings','Retained worker taxes','Worker deductions accumulated','Cumulative remittance'],seed:'taxable-gross'},
 {headers:['Roster label','Staff stage','Work province','Payout rhythm','Gross cash ledger','TX7','Worker cash offsets','Settled cash'],seed:'undefined-tax'},
 {headers:['Individual key','Active marker','Duty jurisdiction','Payroll interval','Accumulated cash gross','Personal levy total','Personal cash reductions','Net settlement sum'],extra:[['Employer tax YTD','Separate employer side taxes outside employee pay.','42.50'],['Employer contribution YTD','Separate employer funded contribution outside employee deductions.','15.00']],seed:'combined-tax'},
 {headers:['Roster identity','Service state','Work postal region','Check cycle','Gross delivered to date','Retained statutory worker tax','Nonstatutory worker deductions','Paid cash balance'],seed:'control-total'},
 {headers:['Identity sequence','Employment indicator','Duty state code','Regular cycle','Cumulative gross cash credits','Cumulative employee levies','Cumulative cash cuts','Cumulative cleared wages'],seed:'duplicate-id'},
 {headers:['Payroll person key','Engagement status','Duty situs','Payroll recurrence','Earnings cash accumulation','Tax retention employee','Cash deductions employee','Settled cash accumulation'],seed:'scope-period'},
 {headers:['Staff sequence','Relationship stage','Job state code','Recurring pay interval','Gross dollar tally','Worker tax tally','Employee deduction tally','Take-home dollar tally'],seed:'blank-money'},
 {headers:['Paid worker reference','Service standing','Work site state','Pay timetable','Cash earnings running total','Withheld employee levies running total','Worker non-tax running total','Paid-out cash running total'],seed:'swap-state'},
 {headers:['Payee ref','Employment snapshot flag','Declared work situs','Pay cycle descriptor','Cash remuneration YTD','Employee-side taxation YTD','Non-tax employee reductions YTD','Employee cash received YTD'],seed:'scope-granularity'}
];
const json=x=>JSON.stringify(x,null,2)+'\n';
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const fmt=n=>String(Math.floor(n/100))+'.'+String(n%100).padStart(2,'0');
const grouped=n=>{const [a,b]=fmt(n).split('.');return a.replace(/\B(?=(\d{3})+(?!\d))/g,',')+'.'+b};
const esc=x=>/[",\r\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x;
const clone=x=>structuredClone(x);
// Independent fictional control specification first: three invented workers, integer cents.
// Never derive these controls from CSV or mappings. Arithmetic defines this synthetic ledger.
function ledger(i,j){
 return [0,1,2].map((r)=>{
  const gross=265037+i*18371+j*9728+r*111219, tax=33721+i*927+j*2371+r*11983;
  const ded=r===1?0:5500+i*239+j*107+r*335;
  return {employee_id:'SYN-'+String(101+i*12+j*4+r).padStart(i===7?6:4,'0'),
   employment_status:r===2?'terminated':'active',work_state:['WA','MA','CO'][(r+i+j)%3],
   pay_frequency:['weekly','biweekly','semimonthly','monthly'][(r+i+j)%4],
   ytd_gross:gross,ytd_employee_tax:tax,ytd_deductions:ded,ytd_net:gross-tax-ded};
 });
}
function scope(family){return {entity_id:'SYN-CO-BENCH-'+family,tax_year:2026,period_start:'2026-01-01',period_end:'2026-08-31',basis:'check_date',currency:'USD',granularity:'employee_ytd_summary',population:'all_paid_employees',profile:'simple_cash_v1'}}
const cases=[],labels=[];
for(const [i,spec] of familySpecs.entries()){
 const family='F'+String(i+1).padStart(2,'0');
 for(const j of [0,1]){
  const id='B'+String(i+1).padStart(2,'0')+'-'+['X','Y'][j];
  const blocked=j===(i%2), rows=ledger(i,j), sc=scope(family), agg={employee_count:rows.length,...Object.fromEntries(money.map(k=>[k,rows.reduce((a,r)=>a+r[k],0)]))};
  const control={scope:clone(sc),evidence_id:'SYN-CONTROL-'+id,provenance:'Separately specified synthetic ledger and control totals, established before rendering the source export.',employees:clone(rows),aggregate:agg};
  let columns=spec.headers.map((header,k)=>({key:keys[k],header,definition:meanings[k][(i+k)%2]}));
  for(const [header,definition,value] of spec.extra||[])columns.push({key:null,header,definition,value});
  const sourceRows=rows.map(r=>({...r}));
  const reference={id,family,expected_status:blocked?'BLOCKED':'READY_FOR_REVIEW',mapping_applicable:true,mapping:Object.fromEntries(columns.filter(c=>c.key).map(c=>[c.key,c.header])),non_target:columns.filter(c=>!c.key).map(c=>c.header),seeded_blockers:[],seed_description:blocked?spec.seed:'none'};
  const tag=(code,more={})=>reference.seeded_blockers.push({code,...more});
  const sourceScope=clone(sc);
  if(blocked){
   switch(spec.seed){
    case 'missing-worker':sourceRows.pop();tag('ID_MISSING',{employee_id:rows[2].employee_id});break;
    case 'offset':for(const k of ['ytd_gross','ytd_net']){sourceRows[0][k]+=7500;sourceRows[1][k]-=7500;tag('ROW_MISMATCH',{employee_id:rows[0].employee_id,field:k});tag('ROW_MISMATCH',{employee_id:rows[1].employee_id,field:k})}break;
    case 'undefined-net':columns[7].header='C9';columns[7].definition=null;reference.mapping.ytd_net=null;tag('MAPPING_UNRESOLVED',{target:'ytd_net'});break;
    case 'taxable-gross':columns[4].header='Taxable wage base YTD';columns[4].definition='Taxable wages for one fictional tax base; not cash gross.';sourceRows.forEach(r=>r.ytd_gross-=1000);reference.mapping.ytd_gross=null;tag('MAPPING_UNRESOLVED',{target:'ytd_gross'});break;
    case 'undefined-tax':columns[5].definition=null;reference.mapping.ytd_employee_tax=null;tag('MAPPING_UNRESOLVED',{target:'ytd_employee_tax'});break;
    case 'combined-tax':columns[5].header='Total payroll tax combined';columns[5].definition='Combined taxes including employee and employer taxes; not an employee-only amount.';sourceRows.forEach(r=>r.ytd_employee_tax+=4250);reference.mapping.ytd_employee_tax=null;tag('MAPPING_UNRESOLVED',{target:'ytd_employee_tax'});break;
    case 'control-total':control.aggregate.ytd_gross+=100;tag('CONTROL_INCONSISTENT',{field:'ytd_gross'});break;
    case 'duplicate-id':sourceRows[1].employee_id=sourceRows[0].employee_id;tag('ID_DUPLICATE',{employee_id:rows[0].employee_id,side:'source'});break;
    case 'scope-period':control.scope.period_end='2026-07-31';reference.mapping_applicable=false;tag('SCOPE_MISMATCH');break;
    case 'blank-money':sourceRows[1].ytd_deductions=null;tag('INVALID_MONEY',{line:null,field:'ytd_deductions'});break;
    case 'swap-state':{const x=sourceRows[0].work_state;sourceRows[0].work_state=sourceRows[1].work_state;sourceRows[1].work_state=x;tag('ROW_MISMATCH',{employee_id:rows[0].employee_id,field:'work_state'});tag('ROW_MISMATCH',{employee_id:rows[1].employee_id,field:'work_state'});break}
    case 'scope-granularity':sourceScope.granularity='paycheck_detail';reference.mapping_applicable=false;tag('UNSUPPORTED_SCOPE');break;
   }
  }
  // Separate layouts with deterministic rotation/reversal, independent of mapping algorithm.
  // Reorder rows to ensure comparisons are key-based.
  const shift=(i*3+1)%columns.length;
  columns=columns.slice(shift).concat(columns.slice(0,shift));if(i%2)columns.reverse();
  const render=(r,c)=>c.key===null?c.value:r[c.key]===null?'':money.includes(c.key)?(i===9?grouped(r[c.key]):fmt(r[c.key])):String(r[c.key]);
  const ordered=sourceRows.slice().reverse();
  const csv=[columns.map(c=>c.header),...ordered.map(r=>columns.map(c=>render(r,c)))].map(row=>row.map(esc).join(',')).join('\n')+'\n';
  if(spec.seed==='blank-money'&&blocked)reference.seeded_blockers[0].line=2+ordered.findIndex(r=>r.employee_id===rows[1].employee_id);
  const envelope={contract_version:'0.2',synthetic:true,source:{scope:sourceScope,report_id:'SYN-REPORT-'+id,file_name:id+'.csv',money_format:'usd_decimal',columns:columns.map(({header,definition})=>({header,definition}))},controls:control};
  const envelopeText=json(envelope);
  cases.push({id,family,csv,envelope:envelopeText});
  labels.push({...reference,csv_sha256:hash(csv),envelope_sha256:hash(envelopeText)});
 }
}
const participant={version:'candidate-v1',notice:'Fictional development holdout candidates; do not read reference answers before trial.',cases};
const reference={version:'candidate-v1',status:'AUTHOR_SPECIFIED_NOT_HUMAN_REVIEWED',notice:'Design-side answer key; not independent human ground truth. No candidate method should receive this file.',labels};
fs.mkdirSync(path.join(out,'reference'),{recursive:true});
const ptext=json(participant),rtext=json(reference);
fs.writeFileSync(path.join(out,'cases.json'),ptext);
fs.writeFileSync(path.join(out,'reference','author-labels.json'),rtext);
const data=JSON.stringify(participant).replace(/</g,'\\u003c');
const script=`const cases=${data}.cases;const pick=document.getElementById('case');for(const c of cases){const o=document.createElement('option');o.value=c.id;o.textContent=c.id;pick.append(o)}function save(name,content,type){const url=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000)}const chosen=()=>cases.find(c=>c.id===pick.value);document.getElementById('csv').onclick=()=>save(chosen().id+'.csv',chosen().csv,'text/csv');document.getElementById('json').onclick=()=>save(chosen().id+'.json',chosen().envelope,'application/json');`;
const csp=crypto.createHash('sha256').update(script).digest('base64');
const style='body{margin:0;background:#f3f6f5;color:#17352f;font:16px system-ui,sans-serif}main{max-width:620px;margin:72px auto;padding:32px;background:white;border:1px solid #d7e1dd;border-radius:14px}h1{font-size:26px;margin:0 0 12px}label{display:block;font-weight:600;margin-top:24px}select,button{font:inherit;padding:12px;border:1px solid #a5bab3;border-radius:8px;margin:8px 6px 8px 0}button{background:#173f36;color:white;cursor:pointer}small{color:#60736e}';
const cssCsp=crypto.createHash('sha256').update(style).digest('base64');
const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'sha256-'+csp+'\'; style-src \'sha256-'+cssCsp+'\'; connect-src \'none\'; object-src \'none\'; base-uri \'none\'"><title>Relay benchmark case pack</title><style>'+style+'</style></head><body><main><h1>Relay benchmark case pack</h1><p>24 fictional candidate inputs. Use the assigned case ID. Download both files, then upload them to Relay v0.2.</p><label for="case">Case ID</label><select id="case"></select><div><button id="csv">Download source CSV</button><button id="json">Download manifest &amp; controls JSON</button></div><small>Candidate v1 · No answer key included. No network requests. Do not use real payroll data.</small></main><script>'+script+'</script></body></html>';
fs.writeFileSync(path.join(root,'benchmark-case-pack.html'),html);
const manifest={version:'candidate-v1',status:'PENDING_HUMAN_LABEL_REVIEW_NOT_FROZEN_FOR_SCORING',family_count:familySpecs.length,case_count:cases.length,hashes:{'cases.json':hash(ptext),'reference/author-labels.json':hash(rtext),'../../benchmark-case-pack.html':hash(html)},case_hashes:labels.map(({id,csv_sha256,envelope_sha256})=>({id,csv_sha256,envelope_sha256}))};
fs.writeFileSync(path.join(out,'manifest.json'),json(manifest));
console.log('Candidate cases:',cases.length,'distinct layouts:',familySpecs.length,'candidate dataset hash:',hash(ptext));
