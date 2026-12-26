const $=x=>document.getElementById(x),find=(list,id)=>list.find(x=>x.id===id),fmt=x=>x.toLocaleString('en-SG',{minimumFractionDigits:2,maximumFractionDigits:2}),money=x=>'S$'+fmt(x/100);
let d,s,actions;
const box=(h,t)=>'<div class="box"><h2>'+h+'</h2>'+t+'</div>',line=(x,y)=>'<div class="line"><span>'+x+'</span><b>'+y+'</b></div>',grid=(x,y)=>'<div class="grid">'+x+y+'</div>',note=(x,w=false)=>'<div class="note '+(w?'warn':'')+'">'+x+'</div>',tools=(...a)=>'<div class="tools">'+a.join('')+'</div>',stats=(...v)=>'<div class="stats">'+v.map(([x,y])=>'<div class="stat"><b>'+y+'</b>'+x+'</div>').join('')+'</div>';
function btn(t,f,off=false,cls='solid',on=null){return '<button class="'+cls+'" data-act="'+(actions.push(f)-1)+'" '+(off?'disabled ':'')+(on===null?'':'aria-pressed="'+on+'"')+'>'+t+'</button>'}
const tabs=(key,arr)=>tools(...arr.map((x,i)=>btn(x,()=>s[key]=i,false,'',i===(s[key]||0))));
function select(label,items,id,f){return '<label>'+label+'<select data-change="'+(actions.push(f)-1)+'">'+items.map(([k,v])=>'<option value="'+k+'" '+(k==id?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'}
function list(items,key,render){return '<input class="wide" type="search" id="search" placeholder="Search records" aria-label="Search records"><div class="list">'+items.map(x=>btn(render(x),()=>s[key]=x.id,false,'row',s[key]===x.id)).join('')+'<p id="empty" hidden>No matching records.</p></div>'}
function production(){
 $('guide').innerHTML='<b>Try it.</b> On FL-0101-A, check piece 04, then resolve the mark on 01. Pack the remaining pieces and release the batch. Try searching FL-0101 to see why the suffix matters.';
 const b=find(d.batches,s.batch||='b1'),records=d.events.filter(r=>r.batchId===b.id),cancel=records.filter(r=>r.kind==='reverse').map(r=>r.targetEventId),live=records.filter(r=>!cancel.includes(r.id)&&r.kind==='capture'),pcs=d.pieces.filter(x=>x.batchId===b.id),has=(p,st)=>live.some(e=>e.pieceId===p&&e.stationId===st),count=st=>live.filter(e=>e.stationId===st).reduce((a,e)=>a+e.quantity,0),issues=d.issues.filter(x=>x.status==='open'&&records.some(e=>e.id===x.eventId)),held=p=>issues.some(x=>find(records,x.eventId).pieceId===p);
 const log=t=>{(b.history??=[]).unshift(t)},scan=(p,st)=>{if(has(p,st)){log(p+' · duplicate ignored');return}d.events.push({id:'demo'+d.events.length,batchId:b.id,pieceId:p,stationId:st,kind:'capture',quantity:1});log(p+' · '+st)};
 let left=list(d.batches,'batch',x=>x.reference+'<span>'+x.expected+' pcs</span>'),right=tabs('tab',['Stations','Labels','History']);
 const released=count('release')>=b.expected;
 if(s.tab===1){
 let ix=Math.min(b.tag||1,b.expected),code=b.reference+'-'+String(ix).padStart(2,'0');
 right+=select('Piece',Array.from({length:b.expected},(_,i)=>[i+1,i+1]),ix,x=>b.tag=+x)+tabs('offset',['Centred','Excess offset'])+'<div class="tag">'+code+'<i></i>Piece '+ix+' / '+b.expected+'</div>'+note(s.offset?'Clipping risk. Centre the label before printing.':'Illustrative barcode · no printer connected.',s.offset)+tools(btn(b.prints?.[code]?'Reprint · damaged':'Simulate print',()=>{b.prints??={};b.prints[code]=(b.prints[code]||0)+1;log(code+' · print '+b.prints[code])},!!s.offset))+line('Copies of this tag',b.prints?.[code]||0);
 }else if(s.tab===2)right+=(b.history||[]).map(x=>line('Session',x)).join('')+records.filter(x=>x.id[0]==='e').reverse().map(x=>line(x.pieceId||b.reference,x.kind+' · '+x.stationId)).join('');
 else if(b.mode==='batch')right+=note('This batch was counted in bulk. Five of six reached processing. Piece-level tracing is unavailable.',true)+line('Received',count('receive'))+line('Processed',count('process'));
 else{
 right+=note(released?'Handover complete.':issues.length?'Quality hold. A scan records movement. The mark needs separate review.':'Pack all checked items before handover.',!released&&issues.length>0);
 for(let p of pcs){let id=p.id,q=has(id,'quality'),pack=has(id,'pack'),h=held(id);
 right+=line(id,(has(id,'release')?'Released':pack?'Packed':q?'Checked':has(id,'process')?'Processed':'Received')+(h?' · Hold':''))+tools(btn(q?'Rescan':'Check quality',()=>scan(id,'quality'),released||has(id,'release')||!has(id,'process'),q?'':'solid'),h?btn(p.rework?'Confirm recheck':'Send for rework',()=>{if(p.rework){issues.filter(x=>find(records,x.eventId).pieceId===id).forEach(x=>x.status='closed');log(id+' · recheck passed')}else{p.rework=true;log(id+' · rework requested')}},released):'',!pack?btn('Pack',()=>scan(id,'pack'),h||!q||released):'')}
 right+=tools(btn(released?'Released':'Release batch',()=>{pcs.filter(p=>!has(p.id,'release')).forEach(p=>scan(p.id,'release'));log('Batch released')},released||issues.length>0||count('pack')!==b.expected||count('quality')!==b.expected));
 }
 return stats(['Expected',b.expected],['Quality',count('quality')],['Packed',count('pack')],['Open issues',issues.length])+grid(box('Batch register',left),box(b.reference,right+(b.history?.length&&s.tab!==2?note(b.history[0]):'')))
}
function field(){
 $('guide').innerHTML='<b>Try it.</b> Finish the East lobby checklist at Maple Court. Review the scuff separately, submit proof as the worker, then recheck as supervisor. Compare the client report.';
 const site=find(d.sites,s.site||='s1'),items=d.occurrences.filter(x=>find(d.assignments,x.assignmentId).siteId===site.id),task=find(items,s.task)||items[0];s.task=task.id;
 const area=x=>find(d.areas,x.areaId).label,v=find(d.templateVersions,task.templateVersionId),n=items.filter(x=>x.done).length,issue=site.issue??(site.id==='s1'?'Open':'None');
 let top=tools(select('Location',d.sites.map(x=>[x.id,x.name]),site.id,x=>s.site=x),tabs('role',['Worker','Supervisor','Client report']))+stats(['Scheduled',items.length],['Completed',n],['Outstanding',items.length-n],['Quality action',issue]);
 if(s.role===2)return top+box(site.name+' · service report','<progress max="'+items.length+'" value="'+n+'"></progress>'+items.map(x=>line(area(x)+' · '+x.dueTime,x.done?'Complete':'Due')).join('')+note('Inspection follow-up · '+issue+'. Checklist completion and inspection outcomes are tracked separately.'));
 const ass=find(d.assignments,task.assignmentId);let left=items.map(x=>btn(area(x)+' · '+x.dueTime+'<span>'+(x.done?'Done':x.roleSnapshot)+'</span>',()=>s.task=x.id,false,'row',task===x)).join('');
 let r=line('Assigned',find(d.workers,ass.workerId).alias)+line('Schedule',v.frequency+' · '+task.dueTime);
 task.checks??=d.checkResults.filter(z=>z.occurrenceId===task.id&&z.result==='pass').map(z=>z.checkId);
 if(!s.role){
 r+=tools(...v.checklist.map(x=>{let on=task.checks.includes(x.id);return btn((on?'✓ ':'○ ')+x.label,()=>task.checks=on?task.checks.filter(a=>a!==x.id):task.checks.concat(x.id),task.done,'',on)}));
 if(v.evidenceRequired)r+=tools(btn(task.proof?'✓ Evidence attached':'Attach sample evidence',()=>task.proof=true,task.done||task.proof,''));
 let ok=v.checklist.every(x=>!x.required||task.checks.includes(x.id))&&(!v.evidenceRequired||task.proof);
 r+=tools(btn(task.done?'Completed':'Complete task',()=>task.done=true,task.done||!ok))+(!ok?note('Finish required checks and attach any required evidence.',true):'');
 }else r+=line('Checklist',task.done?'Complete':'Outstanding')+line('Evidence',task.proof?'Attached':'None')+line('Tomorrow’s cover',task.cover||'Original assignment')+tools(btn('Assign relief tomorrow',()=>task.cover='Relief team',!!task.cover));
 let ctl='';if(issue==='None'||issue==='Closed')ctl=s.role?btn('Flag new issue',()=>{site.issue='Open';site.problem=area(task)+' · check surface'}):'';
 else if(s.role&&issue==='Open')ctl=btn('Assign to caretaker',()=>site.issue='Assigned');
 else if(!s.role&&issue==='Assigned')ctl=btn('Submit repair proof',()=>site.issue='Review');
 else if(s.role&&issue==='Review')ctl=btn('Accept recheck',()=>site.issue='Closed')+btn('Return to worker',()=>site.issue='Assigned',false,'');
 else ctl=note(issue==='Assigned'?'Switch to Worker to submit proof.':'Switch to Supervisor to review.');
 return top+grid(box('Today’s route',left),box(area(task),r+'<h3>Site inspection · '+issue+'</h3>'+(issue!=='None'?(site.problem||'East lobby · scuff on shared surface'):'')+tools(ctl)))
}
function people(){
 $('guide').innerHTML='<b>Try it.</b> Compare Nova’s January and May balances, approve the request and renew the training card. Open Sage’s record to investigate a missing start date. All policies and pay examples are fictional.';
 let company=find(d.companies,s.co||='co1'),staff=d.employment.filter(x=>x.companyId===company.id),p=find(staff,s.person)||staff[0];s.person=p.id;
 const docs=d.docRecords.filter(x=>x.employmentId===p.id),days=x=>Math.round((Date.parse(x)-Date.parse('2028-05-15'))/86400000),req=d.leaveRequests.find(x=>x.employmentId===p.id&&x.state==='pending');
 let top=select('Company',d.companies.map(x=>[x.id,x.name]),company.id,x=>{s.co=x;s.tab=0})+stats(['People',staff.length],['Missing start date',staff.filter(x=>!x.startDate).length],['Due in 30 days',d.docRecords.filter(x=>find(staff,x.employmentId)&&days(x.expiryDate)>=0&&days(x.expiryDate)<=30).length]);
 let r=line(p.position,p.employeeCode)+tabs('tab',['Leave','Documents','Pay preview']);
 if(s.tab===1){
 if(!docs.length)r+=note('No document on file.');
 docs.forEach(x=>{let n=days(x.expiryDate);r+=line(x.type+' · v'+x.version,x.expiryDate)+note(n<0?'Expired':n+' days until expiry',n<=30)+tools(btn(x.reminded?'Reminder queued':'Queue reminder',()=>x.reminded=true,n>30||x.reminded),btn('Renew for one year',()=>{x.old=x.expiryDate;x.expiryDate=(+x.old.slice(0,4)+1)+x.old.slice(4);x.version++;x.reminded=false},!!x.old,''))+(x.old?line('Archived expiry',x.old):'')})
 }else if(s.tab===2){
 const a=d.payItems.find(x=>x.employmentId===p.id);
 if(a){let rate=a.baseCents/a.workDays/a.hoursPerDay*a.multiplier,t=a.baseCents+Math.round(rate*a.overtimeHours)+a.allowanceCents-a.deductionCents;
 r+=note('Illustrative worksheet · fictional credits only.')+select('Overtime hours',[...new Set([0,2,4,6,8,a.overtimeHours])].map(n=>[n,n]),a.overtimeHours,n=>a.overtimeHours=+n)+line('Base',fmt(a.baseCents/100))+line('Overtime',fmt(rate*a.overtimeHours/100))+line('Allowance less deduction',fmt((a.allowanceCents-a.deductionCents)/100))+line('Draft total',fmt(t/100))+tools(btn('Approve snapshot',()=>{(a.versions??=[]).push(t)},a.versions?.at(-1)===t))+(a.versions||[]).map((v,i)=>line('Approved v'+(i+1),fmt(v/100))).join('')}
 else r+=note('No pay worksheet available.')
 }else if(!p.startDate)r+=note('Missing start date. Eligibility calculation paused.',true)+btn('Confirm sample start · 1 Apr 2028',()=>p.startDate='2028-04-01');
 else{
 const dt=s.jan?'2028-01-01':'2028-05-15',valid=Math.floor((Date.parse(dt)-Date.parse(p.startDate))/86400000),ev=d.ledgerEvents.filter(x=>x.employmentId===p.id&&x.appliesOn<=dt).sort((a,b)=>a.appliesOn.localeCompare(b.appliesOn)),bal=ev.reduce((a,x)=>a+x.units,0);
 r+=line('Started',p.startDate)+tools(btn(s.jan?'Return to 15 May':'View 1 January',()=>s.jan=!s.jan,false,''))+line('As of',dt);
 if(valid<60)r+=note(valid<0?'Employment has not started.':(60-valid)+' days to the sample 60-day threshold.',true);
 else {r+=line('Available units',bal)+ev.map(x=>line(x.appliesOn+' · '+x.eventType,(x.units>0?'+':'')+x.units)).join('');
 if(req&&!s.jan&&req.id==='lr1')r+=tools(btn('Approve 16–17 May · 2 units',()=>{req.state='approved';d.ledgerEvents.push({employmentId:p.id,eventType:'approved leave',units:-2,appliesOn:dt})},bal<2))}
 }
 return top+grid(box('Staff directory',list(staff,'person',x=>x.alias+'<span>'+x.employeeCode+'</span>')),box(p.alias,r))
}
function market(){
 $('guide').innerHTML='<b>Try it.</b> Compare Birch at 5 kg and 10 kg. Inspect the terms behind each quote. In the briefing desk, check whether a second article really adds evidence.';
 let top=tabs('tab',['MarketLens','Briefing desk','Action list']);
 if(s.tab===2)return top+box('Management actions',(s.jobs||[]).map(j=>line(j.title,j.done?'Reviewed':'Review due 22 May')+'<p>'+j.text+'</p>'+btn('Mark reviewed',()=>j.done=true,j.done)).join('')||note('Open the briefing desk and assign a follow-up.'));
 if(s.tab===1){
 let a=find(d.stories,s.story||='story1'),ev=d.evidence.filter(x=>a.evidenceIds.includes(x.id)),src=d.candidates.filter(x=>x.eventId===a.eventId);
 let r='<p>'+a.factSummary+'</p>'+line('Priority',a.priority)+line('Independent evidence groups',new Set(ev.map(x=>x.independenceGroup)).size)+src.map(x=>line(x.title,x.state+' · '+x.publishedAt)).join('')+note(a.uncertainty,true)+'<h3>Implication</h3><p>'+a.implication+'</p><h3>Proposed action</h3><p>'+a.actionSuggestion+'</p>'+tools(btn('Assign review',()=>{(s.jobs??=[]).push({id:a.id,title:a.headline,text:a.actionSuggestion})},s.jobs?.some(j=>j.id===a.id)),btn(a.hold?'Resume review':'Hold story',()=>a.hold=!a.hold,false,''))+(a.hold?note('Story held pending additional evidence.'):s.jobs?.some(j=>j.id===a.id)?note('Added to the action list.'):'');
 return top+grid(box('Story queue',list(d.stories,'story',x=>x.headline+'<span>'+x.priority+'</span>')),box(a.headline,r))
 }
 let kg=s.kg||5,period=s.period||'may',idx=d.periods.findIndex(x=>x.id===period),prev=d.periods[idx-1]?.id,rows=d.observations.filter(x=>x.serviceId==='svc1'&&x.periodId===period),valid=x=>x&&x.review==='approved'&&x.unit==='kg'&&x.kind==='flat'&&x.handling==='included'&&x.tax==='included',total=x=>Math.max(x.valueMinor*kg,x.minMinor||0)+(x.feeMinor||0);
 let sorted=rows.filter(valid).sort((a,b)=>total(a)-total(b)),sel=rows.find(x=>x.peerId===(s.peer||'p1'))||sorted[0],max=Math.max(...sorted.map(total)),name=x=>find(d.peers,x.peerId).name,old=d.observations.find(x=>x.periodId===prev&&x.serviceId==='svc1'&&x.peerId===sel.peerId);
 top+=tools(select('Quote month',d.periods.map(x=>[x.id,x.start.slice(0,7)]),period,x=>s.period=x),select('Load in kg',[1,3,5,7,10,15,20].map(x=>[x,x+' kg']),kg,x=>s.kg=+x));
 let l=sorted.map(x=>btn(name(x)+'<span>'+money(total(x))+'</span>',()=>s.peer=x.peerId,false,'row',x===sel)+'<div class="bar"><i style="width:'+total(x)/max*100+'%"></i></div>').join('')+'<h3>Outside ranking</h3>'+rows.filter(x=>!valid(x)).map(x=>btn(name(x)+' · '+x.unit,()=>s.peer=x.peerId,false,'row',x===sel)).join('');
 let r=line('Observed',sel.observedOn)+line('Rate',money(sel.valueMinor)+' / '+sel.unit)+line('Minimum',sel.minMinor==null?'Unknown':money(sel.minMinor))+line('Fee',sel.feeMinor==null?'Unknown':money(sel.feeMinor))+line('Handling',sel.handling)+(valid(sel)?line('Total for '+kg+' kg',money(total(sel)))+line('Previous month at same load',valid(old)?money(total(old)):'Unknown')+note('Apply the minimum charge before adding the fee. Compare only quotes with the same unit and inclusions.'):note('Scope or unit differs. Keep this quote for review without ranking it.',true));
 return top+grid(box('Full-service fabric care',l),box(name(sel),r))
}
function draw(){
 actions=[];let prev=$('search')?.value||'',pos=document.querySelector('.list')?.scrollTop||0;
 $('view').innerHTML=(d.batches?production:d.sites?field:d.companies?people:market)();
 if($('search')){let q=$('search');q.oninput=()=>{let visible=0;document.querySelectorAll('.list button').forEach(b=>{b.hidden=!b.textContent.toLowerCase().includes(q.value.trim().toLowerCase());if(!b.hidden)visible++});$('empty').hidden=!!visible};q.value=prev;q.oninput();document.querySelector('.list').scrollTop=pos}
}
function reset(){s={};d=JSON.parse(JSON.stringify(data));$('view').innerHTML='';draw()}
$('reset').onclick=reset;
function act(id,val){let f=actions[id];if(!f)return;f(val);draw();let q=document.querySelector('[data-act="'+id+'"]:enabled,[data-change="'+id+'"]');q?.focus({preventScroll:true})}
$('view').onclick=e=>{let b=e.target.closest('button[data-act]');if(b&&!b.disabled)act(b.dataset.act)};
$('view').onchange=e=>{if(e.target.dataset.change)act(e.target.dataset.change,e.target.value)};
reset()
