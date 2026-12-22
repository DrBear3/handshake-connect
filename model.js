// Fictional fixtures. The same index identifies each person's role within a company.
const jobs = [
 ['Orbit Labs','Software Engineer Intern','San Francisco, CA',49,'Hybrid','2h','developer tools','Python, React and distributed systems','Maya Chen|Jordan Reed|Priya Shah|Alex Kim'],
 ['Forma','Product Design Intern','New York, NY',43,'On-site','4h','accessible design systems','Figma, prototyping and user research','Olivia Park|James Cole|Ari Patel|Mina Lee'],
 ['Strata AI','Machine Learning Intern','Palo Alto, CA',56,'Hybrid','6h','language model evaluation','PyTorch, retrieval and model testing','Ivy Wu|Drew Scott|Sana Malik|Kai Moon'],
 ['Ripplewood','Data Science Intern','Remote, US',46,'Remote','1d','climate forecasting','SQL, Python and visualization','Alice Lau|Eli Brooks|Riya Roy|Ben Park'],
 ['Arcfield Studio','Frontend Engineer Intern','Brooklyn, NY',45,'Hybrid','2d','creative coding tools','TypeScript, accessibility and Canvas','Jess Li|Noah Gray|Neha Gupta|Leo Lin']
].map(([company,title,city,pay,mode,age,team,skills,names],id)=>({company,title,city,pay,mode,age,team,skills,names:names.split('|'),id}))
const topics=['Application','Interview','Team culture']
function contacts(job,topic,paused){
 const reasons=[
 ['Reviews applications for this role','Coordinates the interview process','Organizes the internship program'],
 ['Can explain how the team evaluates projects','Interviews candidates for this team','Works on the '+job.team+' team'],
 ['Applied from your university last year','Interviewed for this internship last year','Completed this internship last summer'],
 ['Supports recruiting at Lakeview University','Coordinates campus interview days','Hosts intern orientation']
 ]
 return job.names.map((name,i)=>{
  const key=job.id+'-'+i
  const offline=paused[key]??(i===3 && job.id%2===0)
  return {name,key,i,offline,role:['University Recruiter',['Software Engineer','Product Designer','ML Engineer','Data Scientist','Frontend Engineer'][job.id],'Former Intern','Campus Recruiter'][i],reason:reasons[i][topic],rank:[[0,2,1,3],[2,1,0,3],[1,2,0,3]][topic].indexOf(i)}
 }).sort((a,b)=>Number(a.offline)-Number(b.offline)||a.rank-b.rank)
}

const priorities=[
 ['Python','React','Git','REST APIs','Distributed systems'],
 ['Figma','Prototyping','User research','Accessibility','Design systems'],
 ['Python','PyTorch','Model testing','Retrieval','CUDA'],
 ['Python','SQL','Statistics','Visualization','Forecasting'],
 ['React','TypeScript','Accessibility','Canvas','Git']
]
const projects=[
 'Build a dashboard that traces failed builds back to the code change that caused them. Work with a platform engineer to test it on the team’s CI pipeline.',
 'Prototype an accessible account setup flow. Run usability sessions and turn the results into reusable components with the design systems team.',
 'Design an evaluation suite for a retrieval assistant. Compare models on citation accuracy and latency, then present the tradeoffs to the research team.',
 'Combine weather station records with satellite data to forecast local rainfall. Show uncertainty on a map that city planners can use.',
 'Build an interactive drawing tool in the browser and make its editing controls usable with a keyboard and a screen reader.'
]
const sampleSkills=['Python','React','Git','REST APIs','PyTorch','Retrieval','SQL','TypeScript','Prototyping']
const allSkills=[...new Set(priorities.flat())].sort()
function fit(j,skills=sampleSkills){
 const target=priorities[j.id]
 const have=target.filter(s=>skills.includes(s))
 const gaps=target.filter(s=>!skills.includes(s))
 return {have,gaps,score:Math.round(100*have.length/target.length)}
}
function recruiterFor(list){
 // The requisition owner takes precedence over the campus recruiting partner.
 return [0,3].map(i=>list.find(p=>p.i===i)).find(p=>p&&!p.offline)
}
function introduction(j,p,t,skills){
 const {have,gaps}=fit(j,skills)
 const evidence=have.length?' I’ve worked with '+have.slice(0,2).join(' and ')+'.':''
 const questions=[
  p.i===2?'Which project did you highlight in your application?':gaps.length?'How much experience with '+gaps[0]+' do you expect from interns?':'What makes a project stand out during application review?',
  p.i===2?'What helped you most when preparing for your interview?':'What skills should I practice before the first interview?',
  p.i===1?'What would I work on with your team during my first few weeks?':'How do interns work with mentors day to day?']
 return 'Hi '+p.name.split(' ')[0]+', I’m Sam, a computer science student at Lakeview University'+(p.i===2?' too':'')+'. I’m interested in the '+j.title+' role at '+j.company+'.'+evidence+' '+questions[t]
}
if(typeof module!=='undefined')module.exports={jobs,contacts,introduction,fit,recruiterFor,allSkills}

