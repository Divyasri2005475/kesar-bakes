(function(){
const $=id=>document.getElementById(id);
const form=$('enq'),status=$('status');
const dateEl=$('date'),addrWrap=$('addr-wrap'),addr=$('addr');
const iso=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*6e4);return z.toISOString().slice(0,10)};
const today=new Date(),tomorrow=new Date(today.getTime()+864e5);
dateEl.min=iso(today);

document.querySelectorAll('input[name=mode]').forEach(r=>r.addEventListener('change',()=>{
  const d=form.mode.value==='Delivery';addrWrap.hidden=!d;addr.required=d;
}));

const rules=[
 ['name',()=>{const v=$('name').value.trim();return v.length>=2&&v.length<=60},'Please enter your name.'],
 ['phone',()=>{const v=$('phone').value.replace(/[\s-]/g,'').replace(/^\+91/,'');return /^\d{10}$/.test(v)},'Enter a 10-digit phone number.'],
 ['email',()=>{const v=$('email').value.trim();return !v||$('email').checkValidity()},'Check the email address.'],
 ['item',()=>$('item').value!=='','Choose an item.'],
 ['qty',()=>{const n=Number($('qty').value);return Number.isInteger(n)&&n>=1&&n<=20},'Choose between 1 and 20.'],
 ['date',()=>{
   const v=dateEl.value;if(!v)return false;
   const min=$('item').value==='Custom birthday cake'?iso(tomorrow):iso(today);
   return v>=min},()=>$('item').value==='Custom birthday cake'?"Custom cakes need 24 hours' notice.":'Choose today or a later date.'],
 ['mode',()=>!!form.mode.value,'Choose delivery or pickup.'],
 ['addr',()=>{if(form.mode.value!=='Delivery')return true;const v=addr.value.trim();return v.length>=10&&v.length<=200},'Add the delivery address.']
];
const fieldEl=k=>k==='mode'?null:$(k);
function check(rule){
  const [k,ok,msg]=rule,pass=ok(),err=$(k+'-err'),el=fieldEl(k);
  err.textContent=pass?'':(typeof msg==='function'?msg():msg);
  if(el){el.classList.toggle('invalid',!pass);el.setAttribute('aria-invalid',String(!pass));
    if(!pass)el.setAttribute('aria-describedby',k+'-err');else el.removeAttribute('aria-describedby')}
  return pass;
}
rules.forEach(r=>{const el=fieldEl(r[0]);if(el)el.addEventListener('blur',()=>check(r))});
$('item').addEventListener('change',()=>{if(dateEl.value)check(rules[5])});
document.querySelectorAll('input[name=mode]').forEach(r=>r.addEventListener('change',()=>check(rules[6])));

form.addEventListener('submit',async e=>{
  e.preventDefault();status.className='status';status.textContent='';
  const results=rules.map(check);
  const c=$('code').value.trim().toUpperCase();if(c&&c!=='FIRSTBITE'){update();$('code').focus();return}
  const bad=results.indexOf(false);
  if(bad>-1){const k=rules[bad][0];(k==='mode'?form.querySelector('input[name=mode]'):$(k)).focus();return}
  try{
    const res=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form)).toString()});
    if(!res.ok)throw new Error(res.status);
    status.className='status ok';status.textContent='Thank you! We reply on WhatsApp within a day.';
    form.reset();addrWrap.hidden=true;
  }catch(_){
    status.className='status bad';status.textContent="We couldn't send your enquiry. Please try again later.";
  }
  status.focus();
});

// ---- v2 features ----
// 1. Open now badge (Indore time, Tue-Sun 10 am-8 pm)
(function(){
  const el=$('open');if(!el)return;
  const p=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Kolkata',weekday:'short',hour:'numeric',hour12:false}).formatToParts(new Date());
  const day=p.find(x=>x.type==='weekday').value,hr=Number(p.find(x=>x.type==='hour').value)%24;
  const days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],d=days.indexOf(day);
  const openDay=d!==1;
  if(openDay&&hr>=10&&hr<20){el.textContent='Open now, until 8 pm'}
  else{el.classList.add('closed');
    const soon=openDay&&hr<10; // today before opening
    el.textContent=soon?'Closed now, opens at 10 am':(d===0||d===1?'Closed now, opens Tuesday at 10 am':'Closed now, opens tomorrow at 10 am')}
})();

// 2. Menu filter tabs
const tabs=document.querySelectorAll('.tab'),cards=document.querySelectorAll('.card');
tabs.forEach(t=>t.addEventListener('click',()=>{
  tabs.forEach(x=>x.setAttribute('aria-pressed',String(x===t)));
  cards.forEach(c=>{c.hidden=t.dataset.filter!=='All'&&c.dataset.cat!==t.dataset.filter});
}));

// 3. "Enquire about this" fills the form
document.querySelectorAll('.pick').forEach(b=>b.addEventListener('click',()=>{
  $('item').value=b.dataset.item;update();
  $('enquiry').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  setTimeout(()=>$('qty').focus({preventScroll:true}),400);
}));

// 4. Live estimate with FIRSTBITE code
const est=$('estimate'),inr=n=>'₹'+n.toLocaleString('en-IN');
function update(){
  const opt=$('item').selectedOptions[0],code=$('code').value.trim().toUpperCase();
  const codeErr=$('code-err');
  codeErr.textContent=(code&&code!=='FIRSTBITE')?"That code isn't valid. Try FIRSTBITE.":'';
  if(!opt||!opt.value){est.hidden=true;return}
  est.hidden=false;
  if(!opt.dataset.price){est.innerHTML='<p>Custom cakes start from ₹1,200 per kg.</p><small>We confirm the price after your enquiry.</small>';return}
  const q=Math.min(20,Math.max(1,parseInt($('qty').value)||1)),sub=Number(opt.dataset.price)*q;
  const off=code==='FIRSTBITE'?Math.round(sub*.1):0,tot=sub-off;
  let html=`<p>${q} × ${opt.value}: ${inr(sub)}</p>`;
  if(off)html+=`<p>FIRSTBITE, 10% off: −${inr(off)}</p>`;
  html+=`<p class="tot">Estimated total: ${inr(tot)}</p>`;
  if(form.mode.value==='Delivery')html+=`<p>${sub>800?'Free delivery within 5 km on this order.':'Free delivery within 5 km applies on orders above ₹800.'}</p>`;
  est.innerHTML=html+'<small>This is an estimate. We confirm the final price on WhatsApp.</small>';
}
['item','qty','code'].forEach(id=>$(id).addEventListener('input',update));
document.querySelectorAll('input[name=mode]').forEach(r=>r.addEventListener('change',update));
form.addEventListener('reset',()=>setTimeout(()=>{est.hidden=true},0));

// 5. Back to top
const top=document.querySelector('.totop');
addEventListener('scroll',()=>top.classList.toggle('show',scrollY>700),{passive:true});

if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const els=document.querySelectorAll('.quotes figure,.why li');
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.2});
  els.forEach(el=>{el.classList.add('reveal');io.observe(el)});
}
})();
