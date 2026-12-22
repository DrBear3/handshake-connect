const assert=require('node:assert/strict')
const fs=require('node:fs'), vm=require('node:vm')
const root=fs.existsSync('dist/model.js')?'dist/':''
const {jobs,contacts,introduction}=require('./'+root+'model.js')
for(const job of jobs){
 for(const [topic,expected] of [0,2,1].entries()){
  const list=contacts(job,topic,{})
  assert.equal(list[0].i,expected)
  assert.ok(introduction(job,list[0],topic).includes(job.company))
  assert.ok(!contacts(job,topic,{[list[0].key]:true})[0].offline)
  assert.equal(new Set(list.map(p=>p.key)).size,4)
 }
}
// Small DOM doubles exercise the actual event handlers offline.
const nodes={},events={},data={},field={value:'',setCustomValidity(){},reportValidity(){}}
function get(id){return nodes[id]??={showModal(){},close(){},querySelector(){return field}}}
const context=vm.createContext({
 document:{getElementById:get,addEventListener:(a,f)=>events[a]=f,querySelector:()=>null},
 window:{scrollTo(){},addEventListener(){}},innerWidth:1200,setTimeout(){},clearTimeout(){},
 localStorage:{getItem:k=>data[k],setItem:(k,v)=>data[k]=v,removeItem:k=>delete data[k]}
})
for(const file of ['model','app'])vm.runInContext(fs.readFileSync(root+file+'.js','utf8'),context)
function click(action){events.click({target:{closest:()=>({dataset:{action}})}})}
function submit(id,value){field.value=value;get(id).onsubmit({preventDefault(){},target:get(id)})}
function check(t){assert.ok(get('detail').innerHTML.includes(t),t)}
check('Maya Chen')
click('topic:1');check('Interviewed for this internship')
click('save');click('saved');check('Orbit Labs')
click('write:0-2');submit('composer','<img> question');check('&lt;img&gt; question')
click('switch');check('Replying as Priya Shah')
submit('reply','Here is my advice');click('switch');check('Here is my advice')
click('switch');click('availability');click('pause:0-2');click('switch')
check('View chat');check('New messages paused')
click('reset');click('clear');click('messages');check('No messages yet')
click('jobs');get('query').oninput({target:{value:'zzzz'}});check('No results')
console.log('Passing: five jobs, three rankings, contact status, save, send, escape, reply, switch, reset and empty search.')
const {fit,recruiterFor,allSkills}=require('./'+root+'model.js')
for(const j of jobs){
 assert.equal(fit(j,[]).score,0)
 assert.equal(fit(j,allSkills).score,100)
 const pause={[j.id+'-0']:true,[j.id+'-3']:false}
 assert.equal(recruiterFor(contacts(j,1,pause)).i,3)
 pause[j.id+'-3']=true
 assert.equal(recruiterFor(contacts(j,1,pause)),undefined)
}
assert.equal(fit(jobs[0]).score,80)
console.log('Passing: profile fit boundaries, recruiter fallback and unavailable recruiters.')
const avatars=vm.runInContext("jobs.flatMap(j=>contacts(j,0,{}).map(p=>portrait({...p,offline:true})))",context)
assert.equal(new Set(avatars).size,20)
assert.ok(avatars.every(svg=>svg.includes('<svg')&&!svg.includes('webp')))
console.log('Passing: 20 unique non-photographic avatars.')
