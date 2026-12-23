/* Exploratory first-pass rules capture. No reference labels loaded. No human timing or final approval. */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),R=require('../../v02/core.js');
const root=path.resolve(__dirname,'../..'),pack=require('./cases.json'),manifest=require('./manifest.json');
const hash=x=>crypto.createHash('sha256').update(x).digest('hex');
(async()=>{
 const cases=[];
 for(const c of pack.cases){
  const input_hashes={csv_sha256:hash(c.csv),envelope_sha256:hash(c.envelope)};
  const declared=manifest.case_hashes.find(x=>x.id===c.id);
  if(Object.keys(input_hashes).some(k=>declared[k]!==input_hashes[k]))throw Error('Input changed '+c.id);
  try{
   const i=await R.loadInput(c.csv,c.envelope,c.id+'.csv',{synthetic:true}),proposal=R.suggestRules(i).entries;
   cases.push({case_id:c.id,family:c.family,input_hashes,load_status:'LOADED',first_pass:proposal,unresolved:proposal.filter(m=>m.header===null).length});
  }catch(e){cases.push({case_id:c.id,family:c.family,input_hashes,load_status:'REFUSED',refusal_code:e.code||'UNEXPECTED_ERROR',first_pass:null,unresolved:null})}
 }
 const result={experiment:'exploratory-rules-first-pass-v1',notice:'Author-labeled candidate material; first-pass proposals only; not final reviewed accuracy, independent holdout performance or time savings.',candidate_pack_sha256:hash(fs.readFileSync(path.join(__dirname,'cases.json'))),core_sha256:hash(fs.readFileSync(path.join(root,'v02/core.js'))),cases};
 const out=path.join(root,'docs/experiments/phase-4/exploratory/rules-first-pass.json');
 fs.writeFileSync(out,JSON.stringify(result,null,2)+'\n');
 console.log('Captured',cases.length,'cases,',cases.filter(x=>x.first_pass).length,'loaded.');
})().catch(e=>{console.error(e);process.exitCode=1});
