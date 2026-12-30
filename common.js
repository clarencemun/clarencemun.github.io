(()=>{
 const copy=document.querySelector('[data-copy-address]');
 if(copy){
  copy.hidden=false;
  let timer;
  copy.onclick=async()=>{
   const address='clarence'+'@'+'mun.sg';
   try{
    await navigator.clipboard.writeText(address);
    copy.textContent='Email copied';
    clearTimeout(timer);
    timer=setTimeout(()=>copy.textContent='Copy email',2300);
   }catch{window.prompt('Copy my email address',address)}
  };
 }
 const meter=document.querySelector('.read-meter');
 if(meter){
  const article=document.querySelector('main article')||document.querySelector('main');
  const paint=()=>{
   const rect=article.getBoundingClientRect();
   const value=Math.max(0,Math.min(1,(innerHeight-rect.top)/(rect.height||1)));
   meter.style.transform='scaleX('+value+')';
  };
  addEventListener('scroll',paint,{passive:true}); addEventListener('resize',paint);paint();
 }
 const solve=document.querySelector('.optional-path');
 function openPath(){
  if(solve&&location.hash==='#solve')solve.open=true;
 }
 openPath();addEventListener('hashchange',openPath);
 const tabs=document.querySelector('#tabs');
 if(tabs)tabs.addEventListener('keydown',event=>{
  const items=[...tabs.querySelectorAll('button')],n=items.length;
  const i=items.indexOf(event.target);
  const next={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[event.key];
  if(i>=0&&Number.isInteger(next)){
   event.preventDefault();items[next].click();tabs.querySelectorAll('button')[next].focus();
  }
 });
})();
