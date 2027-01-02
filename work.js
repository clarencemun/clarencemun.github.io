const cases=[["Data", "Morning reports", "From spreadsheets to a daily BigQuery dashboard", "A manager checking sales first had to know which spreadsheet was current. Staff already knew how to enter orders in those sheets, and several reports depended on them.", "I left data entry where it was and moved the reporting logic into BigQuery. I separated the source records from the rules for combining enquiries, invoices and orders. That let me check individual rows before trusting the totals.", "Reconciling the results with the source invoices exposed a recurring import error. Some invoices had been quietly disappearing from monthly totals. Finance reporting moved from monthly to daily. Managers now have updated dashboards before the morning meeting, with a spreadsheet fallback if the warehouse is unavailable.", "BigQuery · SQL · Google Sheets", 1], ["Operations", "Production tracking", "Following an order across the factory floor", "A customer hands over one order. The factory handles several separate pieces. A scan against the order alone cannot tell the counter team whether every piece has come back.", "I designed the tracking around station events and quantities. I worked through the difference between a repeat scan, rework and a genuine return, then reconciled historical records before switching over. At the station, staff need to see immediately whether a scan registered.", "I reconciled tens of thousands of historical records to bring separate station logs into one order history. When quantities disagree, staff can see which handover to investigate. The example below uses individual garments to make that decision visible.", "Workflow design · Barcode scanning · Data migration", 0], ["Operations", "Field service assurance", "Separating attendance from quality", "A time stamp tells a managing agent that someone arrived. A completed checklist tells them what the team recorded. Neither tells them what a supervisor found.", "I translated site schedules into recurring tasks by location and role. I kept the supervisor’s inspection separate so a failed check could prompt follow-up without erasing the cleaner’s original entry.", "I built different views of the same work. Frontline staff see what is due, supervisors see what needs checking and administrators can review activity across sites.", "Service design · Recurring schedules · Role-based access"], ["Operations", "People operations", "Keeping renewals and missing records visible", "A list of upcoming renewals looks reassuring until you realise that records with no date never appear on it. Different companies also need separate access to their records.", "I designed a shared administrative tool with company-specific views. I treated missing information as a separate exception and distinguished an incomplete record from one that had met the requirements.", "The tool combines people records, documents and scheduled reminders. Administrators can follow up on incomplete entries alongside the dates already in the calendar.", "Data quality · Access controls · Scheduled reminders"], ["Operations", "Order entry", "A smaller form for a very wide spreadsheet", "Counter staff had to navigate a wide sheet while talking to a customer. Changing its layout risked disrupting the reporting built around it.", "I designed an entry panel inside the familiar sheet. I kept the existing columns, checked downstream dependencies and rehearsed the change on a copy.", "The panel went live over the existing records. Staff could work through the fields in the order they needed them, and reporting continued on the same underlying data.", "Google Sheets · Interface design · Rollout"], ["Data", "Fleet fuel analysis", "Why I withdrew my first conclusion", "Fuel bills were rising. I initially interpreted zero-distance records as evidence of idling. Before using that finding to assess anyone’s driving, I checked the trips in detail.", "The vehicles had been moving. I withdrew the finding and compared weekly fuel invoices, distance travelled and fuel consumed. I also raised the inconsistent readings with the tracking provider.", "Fuel prices explained most of the increase. I advised against scoring drivers on unreliable readings. The model below isolates price so you can see its effect on a fixed journey.", "Reconciliation · Operational analytics · Decision support", 2], ["Data", "Automated imports", "Removing a daily copy-and-paste routine", "A morning dashboard is only useful if the data arrived. Invoice, accounting and dispatch exports followed different schedules and depended on someone remembering each step.", "I mapped each source to the reporting cycle and used scheduled scripts and available APIs to bring the data in. I added validation and a way to alert me when a transfer failed.", "Four tasks now run automatically. Invoice and accounting exports run daily, the dispatch update runs every 15 minutes and trip counts are filled in after each month ends. A failed transfer triggers an alert. I check that the feeds arrived before investigating an unexpected change in sales.", "APIs · Automation · Data validation"], ["Data", "Payment matching", "Knowing when to ask a person", "A bank receipt can match several invoices of the same value. An automatic match could leave a customer’s account showing the wrong balance.", "I designed a reconciliation workflow that ranks possible matches. The reviewer sees suggestions with different levels of confidence and makes the final choice.", "The workflow gives the reviewer a shorter list to investigate while keeping responsibility for the payment decision explicit.", "Reconciliation · Business rules · Human review"], ["AI", "Garment care assistant", "Reading care labels across languages", "A worker handling a garment needs instructions they understand and can follow with the equipment available. A generic answer can recommend a service the factory does not offer.", "I designed a photo-based assistant with guidance in English and Burmese. I refined the responses against the available services and looked for cases where the assistant gave a vague answer instead of a useful next step.", "The prototype turned a label photograph into guidance for a particular workplace. Testing it meant checking whether a worker could act on the answer.", "Image interpretation · Multilingual UX · AI testing"], ["Strategy", "ERP evaluation", "What would we have to maintain?", "A proposed ERP system could connect customer records, quotations, invoicing and dispatch. The buying decision also involved recurring costs and a change to everyday work.", "I prepared a decision paper covering requirements, costs and ownership after launch. I apply the same questions to an internal tool. Who supports it? Can we recover the records? What happens if the platform changes?", "The organisation chose not to proceed with the proposal. The work clarified which operational problems still needed attention regardless of the software decision.", "Requirements · Vendor evaluation · Cost planning"], ["Strategy", "RFID feasibility", "Testing the case for a new tracking method", "Tracking items through production raised a hardware question. Would reading tags in batches justify changing how items were labelled and counted?", "I scoped a limited pilot with tags, a handheld reader and software. I separated the initial tracking requirements from later dashboard and export work.", "The pilot was shelved. I kept the tracking requirement separate from the technology choice when working on barcode-based tools.", "Pilot design · Vendor coordination · Hardware"], ["Operations", "Intake labelling", "A barcode that fits the physical label", "A label can look right on screen and still print in the wrong place. Staff need to produce the correct tag repeatedly at a busy intake station.", "I worked through label dimensions, code prefixes, alternative formats and printer behaviour. I used physical output to guide changes to the print layout.", "The resulting print tool connects order intake to scanning. A change of printer or driver still calls for a fresh print test.", "Barcode design · Print testing · Prototyping"], ["Strategy", "Price comparisons", "What counts as a comparable price?", "Two competitors can list similar services using different units, minimum charges or inclusions. A headline price alone can be misleading.", "I set up a trial report using a consistent comparison set and kept incomplete observations separate from genuine price changes.", "The trial made the gaps in the evidence visible. An unchanged price in the comparable group could be reported without making a claim about the whole market.", "Market research · Comparability · Reporting"], ["AI", "Weekly business briefing", "Turning a reading list into a management brief", "A long list of headlines still leaves a manager with the job of finding what matters.", "I designed a weekly briefing around the source, the development and its possible relevance to operations. I kept possible actions separate from the reported facts.", "The briefing ran across successive weekly editions. The useful test for each item was whether a reader could trace the source and decide what to investigate.", "Research automation · Editorial review · Management"], ["AI", "AI for the Modern Workplace", "Teaching teams to check the answer", "People can learn to write a prompt in a few minutes. Deciding what information to share and when a result is safe to use takes more practice.", "I first gave this 45-minute, non-technical talk as a lunchtime session at JDE Peet’s in Singapore in August 2025. I have since revised it around examples from my own work as a 2026/2027 edition, ready for its next audience. It covers how far AI has come, thinking and communicating with AI, practical chat-assistant workflows, trust and bias, and what managers can do. I ask participants to start with a recurring frustration and describe the judgement it takes to do the job well.", "The practical advice is simple. Test on a copy, check exceptions, name the person who approves the result and plan for who will maintain it.", "Speaking · AI literacy · Governance"], ["AI", "Questions to SQL", "Exploring a database in plain English", "Could someone ask a question about event participation without having to write a query?", "I built a local proof of concept using a language model and MySQL. I used participant questions to explore how ordinary wording maps to database fields.", "I kept it as a proof of concept. A query can run successfully while counting the wrong thing, which makes checking the interpretation essential.", "Local language models · MySQL · Proof of concept"]];

const el=id=>document.getElementById(id);
const caseSkills=[
  [
    "Business Intelligence",
    "Google BigQuery",
    "Data Modelling",
    "Data Visualisation",
    "SQL"
  ],
  [
    "Application Development",
    "Business Process Improvement"
  ],
  [
    "Business Analysis",
    "Application Development",
    "Data Governance"
  ],
  [
    "Data Governance",
    "Workflow Automation",
    "Application Development"
  ],
  [
    "Rapid Prototyping",
    "Business Process Improvement",
    "Application Development"
  ],
  [
    "Business Analytics",
    "Data Quality"
  ],
  [
    "Workflow Automation",
    "API Integration",
    "ETL",
    "Data Quality"
  ],
  [
    "Business Analysis",
    "Workflow Automation",
    "Data Quality"
  ],
  [
    "Generative AI",
    "Application Development",
    "AI Governance"
  ],
  [
    "IT Strategy",
    "Requirements Analysis"
  ],
  [
    "IT Strategy",
    "Business Analysis"
  ],
  [
    "Rapid Prototyping",
    "Business Process Improvement"
  ],
  [
    "Business Analytics"
  ],
  [
    "Generative AI",
    "Workflow Automation",
    "Written Communication"
  ],
  [
    "AI Governance",
    "Generative AI",
    "Public Speaking"
  ],
  [
    "Large Language Models",
    "Rapid Prototyping",
    "SQL",
    "Generative AI"
  ]
];
const skillPicker=el('skillPicker');
// The filter offers a short list of concrete skills. A case still shows all of its own skills when opened.
const pickerSkills=['Application Development','Business Analysis','Business Intelligence','Data Quality','Generative AI','Rapid Prototyping','SQL','Workflow Automation'];
for(const name of pickerSkills){
 skillPicker.add(new Option(name,name));
}
const categories=['All projects','Data','Operations','AI','Strategy'],modal=document.querySelector('dialog');
let current=0,group=cases.map((_,i)=>i);
el('filters').innerHTML=categories.map(c=>'<button aria-pressed="false">'+c+'</button>').join('');

skillPicker.onchange=()=>{el('caseLibrary').open=true;filter(categories[0])};
function filter(cat){

 group=cases.map((_,i)=>i).filter(i=>(cat===categories[0]||cases[i][0]===cat)&&(!skillPicker.value||caseSkills[i].includes(skillPicker.value)));
 el('matchCount').textContent=group.length ? group.length+(group.length===1?' case':' cases') : 'No matches. Choose All projects or change the skill.';
 Array.from(el('filters').children).forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===cat)));
 el('list').innerHTML=group.map(i=>'<div class="entry"><button data-id="'+i+'"><small>'+cases[i][0]+'</small><strong>'+cases[i][1]+'</strong><span>'+cases[i][2]+'</span><b>↗</b></button><button class="jump" data-lab="'+i+'" aria-label="Try '+cases[i][1]+' demo">Try demo ↓</button></div>').join('');
}
el('filters').onclick=e=>{if(e.target.tagName==='BUTTON')filter(e.target.textContent)};
filter(categories[0]);
function openCase(i){
 current=i;
 const url={0:'analytics.html#exec',1:'/flowledger/',2:'/siterounds/',3:'/peopleledger/',5:'analytics.html#fleet',6:'analytics.html#pipe',11:'/flowledger/',12:'/decisionbrief/',13:'/decisionbrief/'}[i];
 el('deep').hidden=!url;
 if(url)el('deep').href=url;

 const [cat,title,headline,problem,decision,result,tools,demo]=cases[i];
 el('detail').innerHTML='<small>'+cat+' / '+title+'</small><h2 id="heading">'+headline+'</h2><div class="caseSkills">'+caseSkills[i].map(s=>'<span>'+s+'</span>').join('')+'</div><p>'+problem+'</p><h3>My approach</h3><p>'+decision+'</p><h3>What followed</h3><p>'+result+'</p><div class="tools">'+tools+'</div>';
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;modal.querySelector('form button').focus();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)openCase(Number(b.dataset.id))});
function jumpTo(i){if(modal.open)modal.close();if(active!==i)selectLab(i);location.hash='lab';el('lab').scrollIntoView();el('picker').focus({preventScroll:true})};
el('try').onclick=()=>jumpTo(current);
el('list').onclick=e=>{let b=e.target.closest('[data-lab]');if(b)jumpTo(+b.dataset.lab)};
el('next').onclick=()=>openCase(group.includes(current)?group[(group.indexOf(current)+1)%group.length]:(current+1)%cases.length);

// Share a case directly while retaining the existing Work filters and demo controls.
const impactLinks = new Map([
  ['#morning-reports', 0],
  ['#automated-imports', 6],
  ['#production-tracking', 1]
]);
function showImpactCase(){
  const id = impactLinks.get(location.hash);
  if(id === undefined) return;
  openCase(id);
}
window.addEventListener('hashchange', showImpactCase);
modal.addEventListener('close', () => {
  if(!impactLinks.has(location.hash)) return;
  history.replaceState(history.state, '', location.pathname + location.search + '#work');
  el('work').scrollIntoView();
});
showImpactCase();
