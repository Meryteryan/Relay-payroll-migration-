/* Exploratory author-label scoring only. Do not use for claims of human-validated accuracy. */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),reference=require('./reference/author-labels.json');
const inPath=path.join(root,'docs/experiments/phase-4/exploratory/rules-first-pass.json'),input=JSON.parse(fs.readFileSync(inPath,'utf8'));
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
assert.equal(input.candidate_pack_sha256,hash(fs.readFileSync(path.join(__dirname,'cases.json'))));
assert.equal(input.core_sha256,hash(fs.readFileSync(path.join(root,'v02/core.js'))));
const counters=()=>({applicable_targets:0,correct_nonnull:0,incorrect_nonnull:0,missed_resolvable:0,correct_abstentions:0,unresolvable_targets:0,unnecessary_abstentions:0,proposals:0,resolvable_targets:0});
const total=counters(),rows=[];
for(const c of input.cases){
 const label=reference.labels.find(l=>l.id===c.case_id);assert.ok(label);for(const k of ['csv_sha256','envelope_sha256'])assert.equal(c.input_hashes[k],label[k]);assert.equal(c.load_status==='LOADED',label.mapping_applicable);
 if(!label.mapping_applicable){rows.push({case_id:c.case_id,load_status:'REFUSED',refusal_code:c.refusal_code,expected_refusal:label.seeded_blockers[0].code,matched_refusal:c.refusal_code===label.seeded_blockers[0].code});continue}
 const count=counters(),errors=[],abstentions=[];
 for(const m of c.first_pass){
  const expected=label.mapping[m.target],actual=m.header;
  count.applicable_targets++;
  if(expected!==null)count.resolvable_targets++;else count.unresolvable_targets++;
  if(actual!==null)count.proposals++;
  if(actual===expected&&actual!==null)count.correct_nonnull++;
  if(actual!==null&&actual!==expected){count.incorrect_nonnull++;errors.push({target:m.target,proposed:actual,expected})}
  if(expected!==null&&actual!==expected)count.missed_resolvable++;
  if(actual===null&&expected===null)count.correct_abstentions++;
  if(actual===null&&expected!==null){count.unnecessary_abstentions++;abstentions.push(m.target)}
 }
 for(const k of Object.keys(count))total[k]+=count[k];
 rows.push({case_id:c.case_id,load_status:c.load_status,...count,first_pass_errors:errors,unnecessary_abstention_targets:abstentions});
}
const ratio=(a,b)=>b? a/b:null;
const result={notice:'Exploratory comparison against author-specified candidate labels, not independent human ground truth. No human review or end-to-end readiness or timing measured.',source_sha256:hash(fs.readFileSync(inPath)),author_labels_sha256:hash(fs.readFileSync(path.join(__dirname,'reference/author-labels.json'))),case_count:rows.length,scope_refusals:rows.filter(r=>r.load_status==='REFUSED').length,matched_scope_refusals:rows.filter(r=>r.matched_refusal===true).length,counts:total,precision:ratio(total.correct_nonnull,total.proposals),recall:ratio(total.correct_nonnull,total.resolvable_targets),correct_abstention_rate:ratio(total.correct_abstentions,total.unresolvable_targets),case_results:rows};
fs.writeFileSync(path.join(root,'docs/experiments/phase-4/exploratory/rules-score.json'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({...result,case_results:undefined},null,2));
