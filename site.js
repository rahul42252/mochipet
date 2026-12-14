const $ = s => document.querySelector(s)
const phrases = ['Okay, one more pet!', 'You came back! ♥', 'Tiny step, big win.', 'Five minutes together?']
let next = 0, playing
function chime(name){
  playing?.pause()
  playing = new Audio(name+'.wav')
  playing.volume = .45
  playing.play().catch(()=>{})
}
$('.hear').onclick = $('.pet').onclick = () => {
  $('.bubble').textContent = phrases[next++ % phrases.length]
  chime('pet')
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    $('.pet').animate([{transform:'none'},{transform:'translateY(-13px) rotate(-4deg)'},{transform:'none'}],{duration:390})
}
$('.dance').onclick = () => chime('dance')
let remaining=300, interval, end
const pad=n=>String(n).padStart(2,'0')
const start=$('.timer button')
function toggle(running){
  start.textContent=running?'Ⅱ':'▶'
  start.setAttribute('aria-label',running?'Pause demo timer':'Start five-minute demo timer')
}
function tick(){
  remaining=Math.max(0,Math.ceil((end-Date.now())/1000))
  $('.timer span').textContent=pad(Math.floor(remaining/60))+':'+pad(remaining%60)
  if(!remaining){clearInterval(interval);interval=null;toggle(false);chime('finish')}
}
start.onclick=()=>{
  if(interval){clearInterval(interval);interval=null;toggle(false);return}
  end=Date.now()+(remaining||300)*1000
  toggle(true);tick();interval=setInterval(tick,250)
}
const pets=[
 ['Mochi','Fox-cat','#ffdfb8','Round glasses, one fluffy tail, and a very convincing side-eye.'],
 ['Boba','Panda','#fffbf5','Soft paws. Impeccable timing on the double facepalm.'],
 ['Pebble','Frog','#a8df85','Small green study buddy. Ask for Popcorn Hops between chapters.'],
 ['Nori','Owl','#dbbbf4','A night owl who looks surprisingly regal in a tiny crown.'],
 ['Byte','Cyber-bot','#abdbff','A blue bot with a glowing antenna and a very literal robot shuffle.']
]
function portrait(i,color){
 const dark='#352940'
 const ears=[
 '<path fill="#ff9f56" d="M15 48L13 7L50 30L87 7L85 48Z"/>',
 '<circle cx="21" cy="24" r="16"/><circle cx="79" cy="24" r="16"/>',
 '', '<path fill="#845eaf" d="M16 46L10 12L50 34L90 12L84 46Z"/>',
 '<path d="M50 29V10"/><circle fill="#78ffd9" cx="50" cy="10" r="6"/><rect x="3" y="40" width="94" height="19" rx="6"/>'
 ][i]
 const eye=x=>'<g transform="translate('+x+' '+(i===2?35:46)+')">'+[
 '<circle fill="none" r="14"/>','<ellipse rx="13" ry="16"/>','<circle fill="white" r="16"/>','<circle fill="white" r="18"/>',''
 ][i]+'<circle stroke="none" fill="'+(i===4?'#65ffde':i===1?'#080611':dark)+'" r="7"/><circle fill="white" stroke="none" cx="-2" cy="-2" r="2.5"/></g>'
 return '<svg viewBox="0 0 100 92" aria-hidden="true"><g stroke="'+dark+'" fill="'+dark+'" stroke-width="3" stroke-linejoin="round">'+ears+'<rect x="10" y="21" width="80" height="59" rx="'+(i===4?15:29)+'" fill="'+color+'"/>'+ (i===4?'<rect x="17" y="30" width="66" height="31" rx="11"/>':i===0?'<path d="M46 46H54"/>':'')+eye(32)+eye(68)+'<path d="M44 63Q50 70 56 63" fill="none" stroke-linecap="round"/><path stroke="#ff9997" stroke-linecap="round" stroke-width="5" d="M23 63h5m44 0h5"/>'+(i===3?'<path fill="#ffaf46" d="M44 56h12l-6 8z"/>':'')+'</g></svg>'
}
pets.forEach(([name,type,color,line],i)=>{
 const b=document.createElement('button')
 b.innerHTML=portrait(i,color)+name
 b.setAttribute('aria-pressed',String(i===0))
 b.onclick=()=>{
   for(const pet of $('.picker').children)pet.setAttribute('aria-pressed',String(pet===b))
   $('.profile strong').textContent=name+' · '+type
   $('.profile p').textContent=line
 }
 $('.picker').append(b)
})

const views=[...document.querySelectorAll('.modes button')]
views.forEach(view=>view.onclick=()=>{
  views.forEach(item=>{
    item.setAttribute('aria-pressed',String(item===view))
    document.getElementById(item.getAttribute('aria-controls')).hidden=item!==view
  })
})
const replies=[$('.reply p').textContent,'You spent 10 minutes on Reddit and 20 watching a café tour. That’s half an hour in one stretch.','Try a 25-minute sprint in Figma before you switch to Safari. I’ll keep you company.']
document.querySelectorAll('.asks button').forEach((question,i)=>question.onclick=()=>{
  $('.reply p').textContent=replies[i]
})
const entries=[...document.querySelectorAll('#entries details')]
const visibleEntries=()=>entries.filter(e=>!e.hidden)
function expansions(){
 const rows=visibleEntries()
 $('#expand').hidden=!rows.length
 $('#expand').textContent=rows.every(e=>e.open)?'Collapse all':'Expand all'
}
function searchGuide(){
 const words=$('#find').value.trim().toLowerCase().split(/\s+/)
 entries.forEach(e=>{
   e.hidden=!words.every(w=>e.textContent.toLowerCase().includes(w))
 })
 const n=visibleEntries().length
 $('#matches').textContent=n?n+' of '+entries.length+' topics':'No results. Try “privacy” or “tricks”.'
 expansions()
}
entries.forEach(e=>e.ontoggle=expansions)
$('#find').oninput=searchGuide
$('#expand').onclick=()=>{
 const rows=visibleEntries(),open=rows.some(e=>!e.open)
 rows.forEach(e=>e.open=open)
 expansions()
}
searchGuide()
