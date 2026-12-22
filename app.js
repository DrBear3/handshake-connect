const $=id=>document.getElementById(id)
const paths={
 Jobs:'M3 7h18v13H3z M8 7V4h8v3 M3 12q9 4 18 0 M12 13v3',
 Saved:'M6 3h12v18l-6-4-6 4z',
 Messages:'M3 4h18v14H8l-5 3z M7 9h10M7 13h6',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
 switch:'M4 8h16l-4-4M20 16H4l4 4',
 close:'M6 6l12 12M6 18L18 6',
 cap:'M2 9l10-5 10 5-10 5zM6 12v5q6 4 12 0v-5M22 9v7',
 pin:'M12 22Q4 13 5 9a7 7 0 0 1 14 0q1 4-7 13M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7v.5'
}
function icon(k){return `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`}
function logo(i){return `<span class="logo l${i}"><svg viewBox="0 0 44 44" aria-hidden="true">${[
 '<g fill="none" stroke="white" stroke-width="3" transform="rotate(-39 22 22)"><ellipse cx="22" cy="22" rx="20" ry="8"/><circle cx="22" cy="22" r="13"/></g>',
 '<path d="M6 5h32a15 15 0 0 1-15 15h-2v4h11a14 14 0 0 1-14 14H6Z"/>',
 '<path d="M3 35 19 6h8L11 35zm12 0 14-25 4 8-10 17zm12 0 8-14 7 14z" fill="#b2f8cf"/>',
 '<path stroke="#fff" stroke-width="4" fill="none" d="M3 15q8-8 18 0t20 0M3 23q8-8 18 0t20 0M3 31q8-8 18 0t20 0"/>',
 '<path d="M4 37V21a18 18 0 1 1 36 0v16H28V21a6 6 0 1 0-12 0v16Z"/>'
 ][i]}</svg></span>`}
function portrait(p){
 // Permute the 20 fixture IDs so each person keeps the same distinct artwork.
 const [jobId,index]=p.key.split('-').map(Number)
 const seed=((jobId*4+index)*13+5)%20
 const [bg,fg,accent]=[
  ['#fff0ba','#ff793e','#7c265a'],['#d0f9ea','#00866c','#ffdb6f'],
  ['#242254','#ae97ff','#efffa5'],['#ffe0ed','#c32668','#ffc436'],
  ['#c7eafa','#345dfa','#f9ffdf']
 ][seed%5]
 const repeat=(n,shape)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${i*360/n} 32 32)">${shape}</g>`).join('')
 const patterns=[
  repeat(8,'<ellipse cx="32" cy="19" rx="6.7" ry="11"/>')+`<circle cx="32" cy="32" r="8" fill="${accent}"/>`,
  `<circle cx="32" cy="32" r="15"/><ellipse cx="32" cy="32" rx="26" ry="7" fill="none" stroke="${accent}" stroke-width="3.5" transform="rotate(-32 32 32)"/><path d="M46 7l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="${accent}"/>`,
  `<path d="M31 6Q34 29 56 31Q34 34 31 58Q28 34 6 31Q28 28 31 6Z"/><path fill="${accent}" d="M47 7l3 7 7 3-7 3-3 7-3-7-7-3 7-3zM16 41l3 6 6 3-6 3-3 6-3-6-6-3 6-3z"/>`,
  `<circle fill="${accent}" cx="38" cy="22" r="12"/><path d="M0 36L21 17L38 37L49 26L65 43V65H0Z"/><path d="M0 48Q19 38 32 47T65 42V64H0Z" fill="${bg}"/><path d="M0 54Q19 44 32 53T65 48V64H0Z"/>`
 ]
 const svg=`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="${bg}"/><g fill="${fg}">${patterns[seed%4]}</g></svg>`
 return `<span class="face">${svg}${p.offline?'':'<b></b>'}</span>`
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const key='connect.demo.1'
function read(){
 try{const s=JSON.parse(localStorage.getItem(key));if(s)return s}catch{}
 return {saved:[],paused:{},threads:{},drafts:{}}
}
let state=read(),page='Jobs',selected=0,topic=0,about=false,filter='',recruiter=false,active='',timer
const job=()=>jobs[selected]
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{notice('Changes only last until refresh')}}
function notice(msg){$('toast').textContent=msg;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',3800)}
function btn(a,label,cl='',extra=''){return `<button data-action="${a}" class="${cl}" ${extra}>${label}</button>`}
function popup(html){
 $('modal').innerHTML=btn('close',icon('close'),'close','aria-label="Close"')+html
 $('modal').showModal()
}
function person(k){
 const [j,i]=k.split('-').map(Number)
 return contacts(jobs[j],topic,state.paused).find(p=>p.i===i)
}
function show(){
 const pages=recruiter?['Messages','Availability']:['Jobs','Saved','Messages']
 $('nav').innerHTML=pages.map(n=>btn(n.toLowerCase(),icon(paths[n]?n:'Jobs')+n+(n==='Messages'&&Object.keys(state.threads).length?' ('+Object.keys(state.threads).length+')':''),page===n?'current':'')).join('')
 $('me').textContent=recruiter?'HR':'SR'
 $('switch').innerHTML=icon('switch')+(recruiter?'Student view':'Recruiter view')
 $('title').textContent=recruiter?(page==='Messages'?'Recruiter inbox':'Availability'):page
 $('search').innerHTML=icon('search')+`<input id="query" aria-label="Search" placeholder="${page==='Messages'?'Search conversations':'Search jobs or companies'}" value="${esc(filter)}">`
 $('query').oninput=e=>{filter=e.target.value;content()}
 content()
}
function content(){
 const match=s=>s.toLowerCase().includes(filter.trim().toLowerCase())
 if(page==='Messages')return inbox(match)
 let results=jobs.filter(j=>(page!=='Saved'||state.saved.includes(j.id))&&match([j.company,j.title,j.city,...priorities[j.id]].join(' ')))
 if(!results.some(j=>j.id===selected)&&results.length)selected=results[0].id
 $('list').innerHTML=results.map(j=>btn('job:'+j.id,logo(j.id)+`<span class="grow"><span class="company">${j.company}</span><strong>${j.title}</strong><small>${j.city} · $${j.pay}/hr</small><small>${recruiter?'':'<b class="match">'+fit(j,state.skills).score+'% match</b> · '}${j.age} ago ${state.saved.includes(j.id)?' · Saved':''}</small></span>`,'job '+(j.id===selected?'chosen':''))).join('')||'<p class="pad">No matching jobs</p>'
 if(!results.length){$('detail').innerHTML=empty(filter?'No results for this search':'No saved jobs yet',filter?'Try a different title or company.':'Use the bookmark on a job to keep it here.');return}
 const j=job(),saved=state.saved.includes(j.id)
 $('detail').innerHTML=`<div class="banner art${j.id}"></div><div class="pad top"><div class="row">${logo(j.id)}<div class="grow"></div>${recruiter?'':btn('save',icon('Saved')+(saved?'Saved':'Save'),saved?'marked':'','aria-pressed="'+saved+'"')}</div>
 <div class="company">${j.company}</div><h2>${j.title}</h2><div class="meta">${icon('pin')}${j.city} · ${j.mode} <span>·</span> $${j.pay}/hr · Summer 2027</div></div>`+
 (recruiter?'<div class="pad">Pause introductions for any contact. Existing conversations stay open.</div>':`<div class="tabs">${btn('people','Match & contacts',!about?'current':'')}${btn('about','About the job',about?'current':'')}</div>`)+
 (about&&!recruiter?`<article class="pad"><h3>What you’ll work on</h3><p>${projects[j.id]} This paid internship runs for 12 weeks from June to August.</p><h3>What you’ll bring</h3><p>Experience with ${new Intl.ListFormat('en').format(priorities[j.id])}. Coursework and personal projects count. Students should return to school after summer 2027.</p>${btn('people','Ask about this job','primary')}</article>`:people(j))
}
function empty(title,text){return `<div class="empty"><h2>${title}</h2><p>${text}</p>${btn(recruiter?'switch':'jobs',recruiter?'Student view':'Browse jobs','primary')}</div>`}
function profile(){
 if(recruiter)return popup('<h2>Recruiter view</h2><p>Manage availability and reply on behalf of the fictional contacts in this demo.</p>')
 const skills=state.skills??sampleSkills
 popup(`<h2>Sam Rivera</h2><p>Lakeview University · Computer Science · Class of 2028</p><h3>Skills on your profile</h3><p>Select the skills you have. Your matches will update for every job.</p><form id="skills"><div class="skillGrid">${allSkills.map(s=>`<label><input type="checkbox" value="${s}" ${skills.includes(s)?'checked':''}>${s}</label>`).join('')}</div><div class="actions">${btn('close','Cancel','','type="button"')}<button class="primary">Update matches</button></div></form>`)
 $('skills').onsubmit=e=>{
  e.preventDefault()
  state.skills=Array.from(e.target.querySelectorAll(':checked'),c=>c.value)
  save();$('modal').close();content();notice('Job matches updated')
 }
}
function summary(j){
 const {have,gaps,score}=fit(j,state.skills)
 const label=['No listed skills yet','Limited match','Partial match','Good match','Strong match','All skills match'][have.length]
 const list=arr=>new Intl.ListFormat('en').format(arr.map(s=>/^[A-Z][a-z]+( |$)/.test(s)&&!['Python','React','Git','Figma','Canvas'].includes(s)?s.toLowerCase():s))
 return `<section class="fit">
 <div class="row"><div class="meter" style="--score:${score}%"><b>${score}%</b></div><div class="grow"><h3>${label}</h3><div class="sub">${have.length} of 5 skills on your profile</div></div>${btn('profile','Edit skills','edit')}</div>
 <div class="summary">${have.length?'Your experience with '+list(have)+' fits the team’s work on '+j.team+'.':'Your profile doesn’t list any of the skills for this role yet.'} ${gaps.length?'If you’ve used '+list(gaps.slice(0,2)).replace(' and ',' or ')+', add a project that shows how.':'Highlight a project using '+have[0]+' in your introduction.'}</div>
 <details><summary>See skill breakdown</summary><div class="tags">${have.map(s=>'<span>✓ '+s+'</span>').join('')}${gaps.map(s=>'<span class="gap">+ '+s+' · Not listed</span>').join('')}</div><small>Each listed skill counts for 20%. This measures profile overlap only. Check the job details for eligibility.</small></details></section>`
}
function contactRow(p,j,badge=''){
 const existing=state.threads[p.key]
 const action=existing?'thread:'+p.key:'write:'+p.key
 return `<div class="contact row">${portrait(p)}<div class="grow"><div class="name">${p.name} ${badge?'<em>'+badge+'</em>':''}</div><div class="role">${p.role} · ${j.company}</div><small>${p.offline?'New messages paused':p.reason}</small></div>${recruiter?btn('pause:'+p.key,p.offline?'Resume':'Pause'):btn(action,icon('Messages')+(existing?'View chat':p.offline?'Paused':'Message'),badge==='Top recruiter'?'primary':'',p.offline&&!existing?'disabled':'')}</div>`
}
function people(j){
 const list=contacts(j,topic,state.paused)
 if(recruiter)return '<div class="pad people">'+list.map(p=>contactRow(p,j)).join('')+'</div>'
 const lead=recruiterFor(list)
 const others=list.filter(p=>p!==lead&&(!p.offline||state.threads[p.key]))
 return summary(j)+`<div class="pad people">
 <div class="row"><h3>Who to contact</h3>${btn('why',icon('info'),'plain','aria-label="How contacts are ranked"')}</div>
 <small>These contacts opted in to questions about this role.</small>
 <div class="filters">${topics.map((n,i)=>btn('topic:'+i,n,i===topic?'active':'','aria-pressed="'+(topic===i)+'"')).join('')}</div>
 ${lead?contactRow(lead,j,'Top recruiter'):'<p>Recruiters have paused new introductions for this role.</p>'}
 ${others.map(p=>contactRow(p,j,p.offline?'':p.i===2?(topic===1?'Interview advice':'Alum from your school'):p.i===1&&topic===2?'On the team':'')).join('')}
 </div>`
}
function compose(k){
 const p=person(k)
 if(p.offline)return notice('This contact has paused messages.')
 const draft=state.drafts[k+'-'+topic]??introduction(job(),p,topic,state.skills)
 popup(`<h2>Message ${p.name}</h2><p>${job().title} · ${topics[topic]}</p><form id="composer"><label>Your introduction<textarea maxlength="600" required>${esc(draft)}</textarea></label><small>Editable draft · Saved on this device only</small><div class="actions"><button type="button" data-action="close">Cancel</button><button class="primary">Send message</button></div></form>`)
 const f=$('composer'),input=f.querySelector('textarea')
 input.oninput=()=>{state.drafts[k+'-'+topic]=input.value;save();input.setCustomValidity('')}
 f.onsubmit=e=>{
  e.preventDefault()
  if(!validate(input))return
  $('modal').close()
  if(person(k).offline)return notice('Messages paused. Your draft is saved.')
  if(state.threads[k])return thread(k)
  state.threads[k]=[{text:input.value.trim(),from:false,time:Date.now()}]
  delete state.drafts[k+'-'+topic];save();thread(k);notice('Sent in demo. Switch to Recruiter view to reply.')
 }
}
function validate(input){
 if(input.value.trim())return true
 input.setCustomValidity('Please enter a message.');input.reportValidity();return false
}
function thread(k){active=k;go('Messages')}
function inbox(match){
 const keys=Object.keys(state.threads).sort((a,b)=>state.threads[b].at(-1).time-state.threads[a].at(-1).time).filter(k=>match(person(k).name+' '+jobs[k.split('-')[0]].company+' Sam Rivera '+state.threads[k].map(m=>m.text).join(' ')))
 if(!keys.includes(active))active=keys[0]
 $('list').innerHTML=keys.map(k=>btn('thread:'+k,portrait(person(k))+`<span class="grow"><strong>${person(k).name}</strong><small>${jobs[k.split('-')[0]].company}</small><small class="snippet">${esc(state.threads[k].at(-1).text)}</small></span>`,'job '+(k===active?'chosen':''))).join('')
 if(!active){$('detail').innerHTML=empty(filter?'No matches':'No messages yet',filter?'Try a different name.':'Choose a job in Student view and send a message to a contact.');return}
 const p=person(active),j=jobs[active.split('-')[0]]
 $('detail').innerHTML=`<div class="pad"><h2>${recruiter?'Sam Rivera':p.name}</h2><p>${j.company} · ${j.title}</p><small>${recruiter?'Replying as '+p.name:'Demo conversation · Only visible on this device'}</small>
 <div class="log" id="log">${state.threads[active].map(m=>`<div class="bubble ${m.from===recruiter?'mine':''}"><small>${m.from?p.name:'Sam Rivera'} · ${new Date(m.time).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}</small>${esc(m.text)}</div>`).join('')}</div>
 <form id="reply"><textarea required maxlength="600" aria-label="Reply" placeholder="Write a reply…"></textarea><div class="actions">${btn('return:'+j.id,'View job','','type="button"')}<button class="primary">Send reply</button></div></form></div>`
 $('log').scrollTop=$('log').scrollHeight
 $('reply').onsubmit=e=>{
  e.preventDefault();const input=e.target.querySelector('textarea')
  input.oninput=()=>input.setCustomValidity('')
  if(!validate(input))return
  state.threads[active].push({text:input.value.trim(),time:Date.now(),from:recruiter});save();thread(active)
 }
}
function go(n){filter='';page=n;about=false;show();window.scrollTo(0,0)}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-action]');if(!b)return
 const [a,v]=b.dataset.action.split(':')
 switch(a){
 case 'jobs':recruiter=false;go('Jobs');break
 case 'saved':go('Saved');break
 case 'messages':go('Messages');break
 case 'availability':go('Availability');break
 case 'switch':recruiter=!recruiter;go(recruiter?(Object.keys(state.threads).length?'Messages':'Availability'):(page==='Messages'&&active?'Messages':'Jobs'));break
 case 'return':selected=+v;go(recruiter?'Availability':'Jobs');break
 case 'job':selected=+v;about=false;content();if(innerWidth<=760)$('detail').scrollIntoView();break
 case 'save':state.saved=state.saved.includes(selected)?state.saved.filter(i=>i!==selected):[...state.saved,selected];save();content();break
 case 'topic':topic=+v;content();document.querySelector('.active')?.focus({preventScroll:true});break
 case 'about':case 'people':about=a==='about';content();break
 case 'write':compose(v);break
 case 'thread':thread(v);break
 case 'pause':state.paused[v]=!person(v).offline;save();content();notice(person(v).offline?'New introductions paused':'Accepting introductions');break
 case 'why':popup('<h2>Why these people?</h2><p>The recruiter responsible for this role appears first. When they pause new introductions, an available campus recruiter takes their place. We order the remaining volunteers by the topic you choose.</p><p>Recruiters handle applications. Former interns from your school know the interview firsthand. Team members can describe daily work.</p><p>A green dot means the person accepts new messages.</p>');break
 case 'profile':profile();break
 case 'info':popup('<h2>Handshake Connect</h2><p>Compare the skills on your sample profile with each job. Edit skills to recalculate your matches. Pick a job and a question. See who can help, edit your introduction and send it. Switch to Recruiter view to answer or pause new messages.</p><p>This independent prototype uses fictional profiles. Messages stay in your browser. Reset the demo to clear them.</p><a href="https://connect-job-contacts-demo.arcticdock64.chatgpt.site/connect-source.zip" download>Download the code and README</a>');break
 case 'reset':popup('<h2>Reset this demo?</h2><p>Clear saved jobs, drafts, messages and availability on this device?</p><div class="actions">'+btn('close','Cancel')+btn('clear','Reset demo','primary')+'</div>');break
 case 'clear':try{localStorage.removeItem(key)}catch{}state=read();selected=topic=0;recruiter=false;active='';go('Jobs');$('modal').close();break
 case 'close':$('modal').close()
 }
})
window.addEventListener('storage',e=>{if(e.key===key){state=read();show()}})
show()
