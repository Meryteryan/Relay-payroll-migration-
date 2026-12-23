/* Author-side fixture consistency check only; not benchmark execution or scorer. */
const a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const R=require('../../v02/core.js'),dev=require('../v02/development.json');
const pack=require('./cases.json'),reference=require('./reference/author-labels.json'),manifest=require('./manifest.json');
const digest=s=>crypto.createHash('sha256').update(s).digest('hex');
const read=p=>fs.readFileSync(path.resolve(__dirname,p));
const attest={synthetic:true,scope:true,independent:true,semantics:true};
const match=(actual,expected)=>Object.entries(expected).filter(([k])=>k!=='target').every(([k,v])=>actual[k]===v);
(async()=>{
 for(const [file,h] of Object.entries(manifest.hashes))a.equal(digest(read(file)),h);
 a.equal(pack.cases.length,24);a.equal(new Set(pack.cases.map(c=>c.family)).size,12);
 const devSchemas=new Set(dev.map(x=>JSON.stringify(x.envelope.source.columns.map(c=>c.header).sort())));
 const schemas=new Set(),seen=new Set();
 let ready=0,blocked=0,refSeeds=0;
 for(const c of pack.cases){
  a.ok(!seen.has(c.id));seen.add(c.id);
  const ref=reference.labels.find(x=>x.id===c.id),mfest=manifest.case_hashes.find(x=>x.id===c.id);
  for(const h of [ref,mfest]){a.equal(digest(c.csv),h.csv_sha256);a.equal(digest(c.envelope),h.envelope_sha256)}
  const env=JSON.parse(c.envelope);const schema=JSON.stringify(env.source.columns.map(c=>c.header).sort());a.ok(!devSchemas.has(schema),'No exact development layout');schemas.add(schema);
  let result,input;
  try{input=await R.loadInput(c.csv,c.envelope,env.source.file_name,{synthetic:true})}
  catch(e){a.equal(ref.mapping_applicable,false,c.id+' unexpected refusal '+e.code);result=R.diagnosticError(e)}
  if(input){
   a.ok(ref.mapping_applicable);
   const mapping=R.KEYS.map(target=>({target,header:ref.mapping[target],method:ref.mapping[target]===null?'abstain':'manual',rationale:'Author-specification fixture consistency check only.',evidence:ref.mapping[target]===null?'none':'human'}));
   const dispositions=ref.non_target.map(header=>({header,status:'acknowledged_non_target',reason:'Separately defined outside the fictional canonical employee contract.'}));
   let approval=null;try{approval=await R.approve(input,mapping,dispositions,attest,1)}catch(e){if(ref.expected_status==='READY_FOR_REVIEW')throw Error(c.id+' unexpected approval error '+e.code+': '+e.message)}
   result=await R.evaluate(input,mapping,dispositions,approval,1);
  }
  a.equal(result.status,ref.expected_status,c.id+' oracle status mismatch');
  for(const seed of ref.seeded_blockers)a.ok(result.issues.some(issue=>match(issue,seed)),c.id+' missing expected '+JSON.stringify(seed));
  // Only author labels used; no rules / model proposals or empirical outcome scored.
  refSeeds+=ref.seeded_blockers.length;
  if(result.status==='READY_FOR_REVIEW')ready++;else{blocked++;a.equal(result.normalized_rows,null)}
 }
 a.equal(ready,12);a.equal(blocked,12);a.ok(schemas.size>=12);
 console.log(JSON.stringify({case_count:24,families:12,distinct_layout_variants:schemas.size,author_oracle_ready:ready,author_oracle_blocked:blocked,author_seed_expectations_present:refSeeds,measurement:'fixture consistency only; no independent labels, rule/model performance or timing'}));
})().catch(e=>{console.error(e);process.exitCode=1});
