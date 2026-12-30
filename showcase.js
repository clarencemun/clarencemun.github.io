(() => {
 const samples = {
 flow:[null,['3 pieces pressed','The count still matches the intake record.'],['2 of 3 packed','One piece is missing. Hold the order and check the handover.']],
 pip:[null,['A silver trail','A sliver of moonlight fell across the water. Pip followed it past the sleeping harbour.'],['Home by moonlight','The trail led back to his windowsill. Pip unfolded his boat and drew the way home.']],
 ink:[null,['What happens when a pupil disagrees?','Before the pilot starts, I’d want every pupil to know which teacher will hear their appeal.']],
 copy:[null,['Fresh roast at yours in 48h ☕',''],['Roast to doorstep speedrun. 48h. 💀','']]
 }
 for (const group of document.querySelectorAll('.pick')) {
   const root=group.parentElement, key=root.dataset.demo
   const buttons=[...group.children]
   const output=root.querySelector('.answer')
   if(key && output) samples[key][0]=[...output.children].map(el=>el.textContent)
   buttons.forEach((button,i)=>button.addEventListener('click',()=>{
     buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
     root.dataset.step=i
     if(!key){
       root.querySelector('.trial').hidden=!!i
       root.querySelector('figure').hidden=!i
     } else if(key==='sales'){
       root.querySelector('.measure strong').textContent=i?'S$10,800':'S$6,480'
       root.querySelector('.measure span').textContent=i?'+8% vs January':'−40% vs February'
       root.querySelector('.readout').textContent=i?'February closed 8% above January. The apparent drop came from comparing a partial month with a full one.':'March is still open. Select closed months to compare two complete months.'
     } else {
       samples[key][i].forEach((text,j)=>output.children[j].textContent=text)
     }
   }))
 }
})()
