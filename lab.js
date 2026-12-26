const labs=[
['Which month would you report?','The latest sales total looks alarming. Check the close status, then test what happens when the warehouse goes offline.','Revenue review'],
['Can this order leave?','The counter expects three pieces. Check the last station for each garment. Try scanning the same item twice before releasing the order.','Order 1048'],
['Who signs off the job?','Follow a lobby cleaning task from the morning shift to a supervisor inspection. Try a failed check to see how follow-up is recorded.','Site A · Lobby'],
['Who needs a reminder?','Review a fictional renewal queue. Resolve missing information and see which records qualify for a reminder within 30 days.','People records'],
['Can we keep the old sheet?','Create an order, sync the dispatch feed and check the invoice suggestion. The underlying row stays visible throughout.','Order entry'],
['What changed the fuel bill?','Compare two months. Change one factor at a time and check the journey log before deciding whether to score drivers.','Fleet costs'],
['Would you publish this import?','Send a batch through validation. A duplicate and a missing invoice can cancel each other out in a row count. Check the identifiers.','Import monitor'],
['Which invoice was paid?','A S$480 transfer arrived from Elm with reference 83. Review the candidates before posting a payment. An equal amount alone is weak evidence.','Bank reconciliation'],
['Can the team follow this advice?','Choose a fictional label and switch between a generic response and a factory brief. These are scripted examples of how I constrained the assistant.','Care label simulator'],
['Build it, buy it or wait?','Test how criticality, ownership and a recovery plan change my recommendation. These are illustrative decisions for a small team.','Technology review'],
['Would a pilot justify expansion?','Vary the number of items and reading accuracy. Compare the exception workload with a fictional review capacity of 20 items per batch.','RFID pilot model'],
['Can a reprint keep its identity?','Create a set of tags for an intake order. Select a piece to reprint without assigning it a new identifier.','Tag preview'],
['Which quote is cheapest?','Compare a cleaning job at different sizes. Account for minimum charges and collection fees before choosing a supplier.','Quote comparison'],
['What deserves a briefing?','Choose a fictional source, inspect the strength of its evidence and decide whether to include it in a management update.','Weekly briefing'],
['What would you share with AI?','Prepare a fictional complaint for a writing assistant. Remove identifying details and keep a human in charge of any refund promise.','Workshop exercise'],
['How many people attended?','A participant can attend more than one session. Explore the difference between counting registrations, check-ins and unique people. Queries are simulated locally.','Question to SQL']
];
let active=0,state={};
const money=v=>'S$'+v.toLocaleString('en-SG',{maximumFractionDigits:2}), line=(a,b)=>'<div class="pair"><span>'+a+'</span><b>'+b+'</b></div>', metric=(v,l)=>'<div class="metric">'+v+'</div><div class="sub">'+l+'</div>',note=(msg,warn=false)=>'<div class="note '+(warn?'warn':'')+'">'+msg+'</div>', bar=(a,b,v,max)=>line(a,b)+'<div class="rail"><i style="width:'+Math.min(100,100*v/max)+'%"></i></div>',stack=lines=>lines.map(x=>line(...x)).join('');
function renderLab(){
 const s=state;let html='',out='',events=[];
 function key(label,fn,selected=false,disabled=false,choice=false){
 const id=events.push(fn)-1;html+='<button data-action="'+id+'" '+(choice?'aria-pressed="'+selected+'"':'')+(disabled?' disabled':'')+'>'+label+'</button>'}
 function group(label){html+='<div class="label">'+label+'</div>'}
 function choose(label,field,items){group(label);items.forEach((x,i)=>key(x,()=>s[field]=i,(s[field]||0)===i,false,true));return s[field]||0}
 function step(label,fn,disabled=false){key(label,fn,false,disabled)}
 function log(v){(s.log??=[]).push(v)}
 let logView=()=>'<div class="events">'+(s.log||[]).slice().reverse().map(x=>'<div>'+x+'</div>').join('')+'</div>';
 switch(active){
 case 0:{
 let closed=choose('Reporting period','closed',['Latest','Closed only']),fail=choose('Reporting source','fail',['Warehouse','Simulate outage']);
 let v=closed?10800:6480,base=closed?10000:10800;
 out=metric((closed?'+':'')+Math.round((v/base-1)*100)+'%',closed?'February against January':'March against February')+bar('January · closed','S$10,000',10000,10800)+bar('February · closed','S$10,800',10800,10800)+bar('March · open','S$6,480',6480,10800)+note(closed?'Both months are complete. March stays visible but is excluded from the comparison.':'March invoicing is still open. Comparing a partial month with a full one overstates the decline.',!closed)+line('Source',fail?'Spreadsheet snapshot · 08:00':'BigQuery · 08:00')+(fail?note('Backup in use. Figures are frozen at the last successful refresh.',true):'');break}
 case 1:{
 let names=['Shirt','Trousers','Jacket'];s.items??=[true,true,false];let count=s.items.filter(Boolean).length;
 group('Record a packing scan');names.forEach((n,i)=>step(n,()=>{log(s.items[i]?n+' · repeat ignored':n+' · packed after pressing');s.items[i]=true},s.sent));
 group('Counter');step('Release order',()=>{s.sent=true;log('All three pieces released')},count!==3||s.sent);
 out=metric(s.sent?'Released':count+' / 3','Pieces ready for collection')+names.map((x,i)=>line(x,s.sent?'Collected':s.items[i]?'Packed':'Last seen at pressing')).join('')+note(s.sent?'History retained for the next enquiry.':count<3?'Release paused. Locate the jacket at pressing before scanning it.':'Order reconciled. The counter can now release it.',count<3)+logView();break}
 case 2:{
 let n=s.n||0;group(['Cleaner','Supervisor','Cleaner','Supervisor','Complete'][n]);if(n===0||n===2)step(n?'Complete follow-up':'Mark lobby cleaned',()=>{s.n=n+1;log(n?'Cleaner · follow-up complete':'Cleaner · task complete')});
 if(n===1||n===3){step('Pass inspection',()=>{s.n=4;log('Supervisor · passed')});step('Flag wet floor',()=>{s.n=2;log('Supervisor · wet floor, revisit requested')})}
 out=metric(['Due','Awaiting check','Rework','Reinspect','Verified'][n],'Daily task · 08:00')+stack([['Attendance','Present'],['Cleaning',n?'Completed':'Pending'],['Inspection',['Pending','Pending','Failed','Review due','Passed'][n]]])+note(n===4?'The inspection and task each retain their own record.':'Attendance, completion and inspection are separate records.')+logView();break}
 case 3:{
 const unit=choose('Company view','unit',['North','South']);s.fixed??=[false,false];s.sent??=[false,false];const fixed=s.fixed[unit],due=unit?1:fixed?2:1;
 group('Administrator');step('Check missing date',()=>s.fixed[unit]=true,fixed);step('Queue reminders',()=>s.sent[unit]=true,!fixed||s.sent[unit]);
 out=metric(due+' due','Renewals within 30 days')+stack([[unit?'S-12':'N-21','12 days'],[unit?'S-19':'N-34',fixed?(unit?'75 days':'24 days'):'Date missing'],[unit?'S-20':'N-38','62 days']])+note(!fixed?'Review the incomplete record before running this batch.':s.sent[unit]?due+' queued for this company only. No email was sent.':'Dates checked. Only upcoming renewals qualify.',!fixed);break}
 case 4:{
 let n=s.n||0;if(!n)choose('Service','service',['Curtains','Sofa']);group('Order desk');let labels=['Create order','Sync dispatch','Check invoices','Accept suggestion','Completed'];
 step(labels[n],()=>{s.n=n+1;log(['New row created','Collection time imported','One matching reference found','Invoice linked by reviewer'][n])},n===4);
 if(n===3)step('Defer match',()=>{s.n=2;log('Invoice left unlinked')});
 out=metric(n?'#207':'New order','Underlying spreadsheet row')+stack([['Service',n?(s.service?'Sofa':'Curtains'):'—'],['Collection',n>1?'Tue · 14:00':'—'],['Invoice',n===4?'INV-207':'—']])+note(['Choose a service to populate the row.','Ready for dispatch details.','Ready to compare invoice references.','Suggested INV-207 matches order 207. Review before linking.','The same row now feeds the reporting sheet.'][n])+logView();break}
 case 5:{
 let price=choose('Fuel price per litre','price',['$2.25','$2.75']),km=choose('Distance','km',['4,000 km','4,400 km']),eff=choose('Efficiency','eff',['10 km/L','8 km/L']);
 step(s.audit?'Hide journey log':'Check journey log',()=>s.audit=!s.audit);
 let litres=(4000+400*km)/(10-2*eff),cost=litres*(2.25+.5*price),p=200*price,d=km*40*(2.25+.5*price),e=cost-900-p-d;
 out=metric(money(cost),money(cost-900)+' above the S$900 baseline')+bar('Price effect',money(p),p,305)+bar('Distance effect',money(d),d,305)+bar('Efficiency effect',money(e),e,305)+line('Volume',litres+' L')+(s.audit?note('Trip 07 · 0 km recorded, but start and end locations differ. Flag the reading for review before drawing conclusions about idling.',true):'<div class="sub">Effects calculated in order, changing one factor at a time.</div>');break}
 case 6:{
 let n=s.n||0;group('Morning job');step(['Validate feed','Reimport missing row','Publish','Published'][n],()=>s.n=n+1,n===3);
 out=metric(n===3?'Published':n===1?'On hold':n===2?'Ready':'3 rows','Expected IDs · 41, 42, 43')+stack([['Invoice 41','$280'],['Invoice 42','$190'],[n<2?'Invoice 42':'Invoice 43',n<2?'$190':'$360'],['Dashboard',n===3?'Today · $830':'Yesterday · $790']])+note(['The row count matches. Are all three invoices present?','Duplicate 42. Missing 43. The previous snapshot stays available.','Three unique IDs confirmed. Total S$830.','Refresh complete. The previous snapshot is retained.'][n],n===1);break}
 case 7:{
 if(s.paid){out=metric('Posted','Elm · INV-83')+line('Amount','S$480')+note('INV-83 settled. The other invoices remain open.');break}let i=choose('Review a candidate','pick',['INV-81','INV-83','INV-88']);group('Payment review');step('Confirm match',()=>s.checked=i,s.paid);step('Leave for review',()=>{s.checked=-1},s.paid);
 if(s.checked===1&&i===1&&!s.paid)step('Post payment',()=>s.paid=true);
 out=metric(s.paid?'Posted':'S$480','Bank reference · Elm 83')+stack([['INV-81 · Oak','$480'],['INV-83 · Elm',s.paid?'Paid':'$480'],['INV-88 · Elm','$460']])+note(s.paid?'INV-83 settled. The other invoices remain open.':s.checked===-1?'Unposted. The exception remains in the review queue.':s.checked===i?['Only the amount matches. Check the payer.','Amount, reference and payer agree. Confirm posting separately.','The payer matches, but the amount and reference differ.'][i]:'Review the payer, amount and reference together.',!s.paid&&s.checked===i&&i!==1);break}
 case 8:{
 let i=choose('Sample label','care',['Hand wash','30°C wash','Unreadable']),mode=choose('Response','mode',['Generic','Factory brief']);
 out=metric(['Hand wash','30°C','Unknown'][i],'Fictional care label')+line('Available service','Machine washing')+line('Confidence',i===2?'Low':'High')+note((mode?['No compatible service. Hold for supervisor review.','Machine service available. Confirm the remaining care symbols before processing.','Hold item. Request a clearer image or manual inspection.']:['Wash the garment by hand.','Wash at 30°C.','Unable to read the label.'])[i],i!==1)+'<div class="sub">Illustrative response only. No image or external model is used.</div>';break}
 case 9:{
 let k=choose('Process','critical',['Leave form','Item tracking','Payroll']),owner=choose('Named support owner','owner',['No','Yes']),back=choose('Tested fallback','back',['No','Yes']);
 let verdict=!owner?'Assign an owner':!back?'Test recovery':k===2?'Assess vendors':k?'Pilot in parallel':'Prototype';
 out=metric(verdict,'Suggested next step')+stack([['Risk',['Low','Operational','Critical'][k]],['Support',owner?'Assigned':'Unassigned'],['Fallback',back?'Tested':'Unproven']])+note(!owner?'Who restores access when the builder is away?':!back?'Rehearse an export and restore before committing.':['Start small and review the first submissions.','Keep the existing process until both sets of counts reconcile.','Compare support guarantees and compliance responsibilities before buying.'][k]);break}
 case 10:{
 let n=[500,1000,2000][choose('Items per batch','size',['500','1,000','2,000'])],rate=[95,98,99][choose('Read rate','rate',['95%','98%','99%'])],miss=n*(100-rate)/100;
 out=metric(miss+' checks','Expected unread items')+bar('Manual review capacity',miss+' / 20',miss,Math.max(20,miss))+line('Expected automatic reads',n-miss)+note(miss>20?'Review capacity exceeded. Test tag placement or reduce batch size.':'Within the assumed limit. Test actual scan conditions and cost before expansion.',miss>20);break}
 case 11:{
 let n=choose('Order size','qty',['1 piece','2 pieces','3 pieces'])+1;s.index=Math.min(s.index||0,n-1);
 group('Choose a tag');for(let j=0;j<n;j++)key('Piece '+(j+1),()=>s.index=j,s.index===j,false,true);
 group('Print preview');let ref='LT-0814-0'+(s.index+1);step('Simulate print',()=>log(ref+' · '+(s.log?.some(x=>x.startsWith(ref))?'reprint':'first copy')));
 out='<div class="paper"><b>'+ref+'</b><div class="code"></div>Piece '+(s.index+1)+' of '+n+'</div>'+note('Decorative barcode. Reprinting keeps the same piece ID.')+logView();break}
 case 12:{
 let n=[1,3,6][choose('Seats','seats',['1','3','6'])],full=choose('Compare','full',['Unit rates','Final quotes']),a=full?Math.max(n*24,90)+15:24,b=full?32*n:32;
 out=metric(a===b?'Tie':a<b?'Studio A':'Studio B',full?'Lowest total quote':'Lowest advertised rate')+bar('Studio A',money(a),a,Math.max(a,b))+bar('Studio B',money(b),b,Math.max(a,b))+note('A charges S$24 per seat with a S$90 minimum plus S$15 collection. B charges S$32 per seat including collection.');break}
 case 13:{
 let i=choose('Source','source',['Notice','Trade press','Social post']);group('Editorial decision');step('Include',()=>s.choice=2*i);step('Hold',()=>s.choice=2*i+1);
 out=metric(['Confirmed','Reported','Unverified'][i],'Fictional source assessment')+'<p>'+['The operator confirms a road closure on Monday.','A trade journal reports a proposed packaging fee.','An anonymous post predicts a doubling of utility prices.'][i]+'</p>'+note(s.choice===2*i?['Brief dispatch. Check affected routes before Monday.','Include as a proposal. Check the primary source before revising prices.','Insufficient evidence. Hold until corroborated.'][i]:s.choice===2*i+1?['A confirmed disruption needs a route review. Consider including it.','Request the original proposal and effective date.','Held for verification.'][i]:'Choose whether this belongs in the briefing.');break}
 case 14:{
 let mask=choose('Customer details','mask',['Keep','Remove']),promise=choose('Refund','promise',['Promise','Request review']);
 out=metric(mask&&promise?'Ready to review':'Revise prompt','Simulated exercise · nothing sent')+'<blockquote>Draft a reply to '+(mask?'a customer':'Sam Example, order 108 at 12 Sample Lane')+' about a late delivery. '+(promise?'Acknowledge the delay and flag compensation for approval.':'Guarantee a full refund today.')+'</blockquote>'+note(!mask?'Remove unnecessary identifiers before using an approved tool.':!promise?'The draft commits the business to an unapproved refund.':'A person still checks the facts and approves the reply.',!mask||!promise);break}
 case 15:{
 let i=choose('Measure','sql',['Registrations','Check-ins','People']);
 out=metric([4,3,2][i],['Registrations','Checked-in sessions','Unique attendees'][i])+stack([['P01 · Morning','Present'],['P01 · Afternoon','Present'],['P02 · Morning','Absent'],['P03 · Afternoon','Present']])+'<pre>SELECT '+(i===2?'COUNT(DISTINCT person_id)':'COUNT(*)')+' FROM sessions'+(i?' WHERE attended = 1':'')+'</pre>'+note(i===2?'P01 attended twice and counts once.':'This counts rows. A person can appear more than once.',i!==2);break}
 }
 const focus=document.activeElement?.dataset?.action;
 el('controls').innerHTML=html;el('display').innerHTML=out;
 el('controls').onclick=e=>{let id=e.target.dataset.action;if(id!==undefined){events[id]();renderLab()}};
 if(focus!==undefined)(el('controls').querySelector('[data-action="'+focus+'"]:enabled')||el('controls').querySelector('button:enabled')||el('resetLab')).focus({preventScroll:true});
}
function selectLab(i){
 active=i;state=i===5?{price:1,km:1}:{};el('picker').value=i;
 el('track').textContent=cases[i][0]+' · '+(i+1)+' of '+labs.length;
 ['task','brief','screen'].forEach((k,j)=>el(k).textContent=labs[i][j]);renderLab()
}
el('picker').innerHTML=cases.map((c,i)=>'<option value="'+i+'">'+String(i+1).padStart(2,'0')+' / '+c[1]+'</option>').join('');
el('picker').onchange=e=>selectLab(+e.target.value);
el('prevLab').onclick=()=>selectLab((active+labs.length-1)%labs.length);
el('nextLab').onclick=()=>selectLab((active+1)%labs.length);
el('resetLab').onclick=()=>selectLab(active);
el('readLab').onclick=()=>openCase(active);
selectLab(0)
