const planetFields = [$('#sample'), $('#sunType'), $('#technique')]
const worldOrder = $('#worldOrder')
const worldCards = $('#worldCards')
const starNames = {M:'Red dwarf', K:'Orange dwarf', G:'Sun-like star', F:'F-type star', D:'White dwarf'}
const features = ['Proxima Centauri b','TRAPPIST-1 e','LHS 1140 b','TOI-700 d','Kepler-442 b','K2-18 b','HD 137010 b','GJ 1002 b','Gliese 12 b']
const catalogIndex = 'https://en.wikipedia.org/wiki/List_of_potentially_habitable_exoplanets'
const lab = 'https://phl.upr.edu/hwc'
const nasaZone = 'https://science.nasa.gov/exoplanets/what-is-the-habitable-zone-or-goldilocks-zone/'
let viewingPlanets = false
let missionQuery = '', planetQuery = ''
const missionInput = search.placeholder
const fmt = number => number.toLocaleString('en-US',{maximumFractionDigits:5})

for(const type of new Set(worlds.map(w=>w.type)))planetFields[1].add(new Option(starNames[type],type))
for(const type of new Set(worlds.map(w=>w.method)))planetFields[2].add(new Option(type,type))
function planetRank(w){
 const rank = features.indexOf(w.name)
 return rank<0 ? 100+w.ly : rank
}
function globe(w){
 const x=[0.3,50,99.7][w.image%3], y=[0.3,50,99.7][Math.floor(w.image/3)]
 return '<div class="sky"><div class="globe" aria-hidden="true" style="--gx:'+x+'%;--gy:'+y+'%"></div><span class="badge">'+w.group+'</span></div>'
}
function dimension(w){
 if(w.radius)return ['Radius',fmt(w.radius)+' × Earth']
 if(w.mass)return [w.method==='Radial velocity'?'Minimum mass':'Mass',fmt(w.mass)+' × Earth']
 return ['Size','Unknown']
}
function worldMatches(w,query){
 const keywords=clean([w.name,w.alias,w.host,w.year,w.method,starNames[w.type],w.name.replace('GJ ','Gliese ')].join(' '))
 return (!query||keywords.includes(clean(query))) && planetFields.every((el,i)=>!el.value||el.value===[w.group,w.type,w.method][i])
}
function renderWorlds(){
 const q=search.value.trim()
 const items=worlds.filter(w=>worldMatches(w,q))
 items.sort([(a,b)=>planetRank(a)-planetRank(b),(a,b)=>a.ly-b.ly,(a,b)=>b.year-a.year,(a,b)=>a.days-b.days,(a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true})][worldOrder.selectedIndex])
 $('#worldCount').innerHTML='Worlds to explore<em>'+items.length+'</em>'
 $('#worldClear').hidden=!q&&!planetFields.some(e=>e.value)
 worldCards.innerHTML=items.map(w=>{
  return '<div class="card">'+globe(w)+'<div class="info"><button class="title" data-world="'+worlds.indexOf(w)+'">'+w.name+'</button><div class="meta">'+fmt(w.ly)+' ly · '+w.year+'</div></div></div>'
 }).join('')||'<p>No matching worlds. Try another host star or reset the filters.</p>'
}
function evidence(w){
 if(w.method==='Debris pattern')return 'A white dwarf emits little light. A very close orbit could therefore receive moderate heating. The debris pattern is indirect evidence only.'
 const energy=w.flux?'At its orbit, the planet receives roughly '+fmt(w.flux*100)+'% of the light Earth gets from the Sun. ':'Its orbit has been studied as a possible temperate environment around a '+starNames[w.type].toLowerCase()+'. '
 const size=w.radius ? (w.radius<=1.6?'Its small radius is compatible with rock, although it does not establish the composition. ':'Its size also fits a planet with deep water layers or a thick gas envelope. ') :
 (w.method==='Transit timing'?'The timing signal gives a mass estimate but no direct radius. ':w.mass<=3?'Its minimum mass is consistent with a rocky planet. The actual mass could be higher. ':'Its minimum mass allows a massive planet with a substantial gas layer. ')
 const climate = w.flux>=1.2?'Reflective clouds might reduce heating. Without them the planet could lose surface water.':
 w.flux&&w.flux<=.5?'Greenhouse warming would be especially important to prevent surface water from freezing.':
 w.type==='M'?'A protective atmosphere would need to survive the red dwarf’s early high-energy radiation.':'Atmospheric pressure and composition would determine whether liquid water could persist.'
 return (w.group==='Under review'?'If the reported signal is planetary, the following estimates apply. ':'')+energy+size+climate
}
function sourceLink(url,label){
 return '<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+'</a>'
}
function field(title,value){
 return '<div><dt>'+title+'</dt><dd>'+value+'</dd></div>'
}
function inspectWorld(w){
 const tentative=w.group==='Under review'
 const facts=[
  ['Host star',w.host],['Stellar class',starNames[w.type]+' ('+w.type+')'],
  ['Distance from Earth',fmt(w.ly)+' light-years'],[tentative?'Reported':'Discovery year',w.year],
  ['Detection',w.method],['Orbital period',fmt(w.days)+' Earth days'],
  ['Orbital size',w.au?fmt(w.au)+' AU':'Not listed'],['Starlight vs Earth',w.flux?fmt(w.flux)+' × Earth':'Not listed'],
  ['Radius',w.radius?fmt(w.radius)+' × Earth':'Not established'],
  [w.method==='Radial velocity'?'Minimum mass':'Mass',w.mass?fmt(w.mass)+' × Earth':'Not established']
 ]
 if(w.temp)facts.push(['Equilibrium temperature',w.temp+' K (model)'])
 const refs=w.links.map((url,i)=>{
  const host=new URL(url).hostname.replace('www.','')
  const label=host.includes('ipac.caltech')?'NASA Exoplanet Archive':host==='science.nasa.gov'?'NASA Science':host==='arxiv.org'?'Research paper on arXiv':host
  return sourceLink(url,(i?'Further reading · ':'Source · ')+label)
 }).join('')
 const companions=worlds.filter(other=>other.host===w.host&&other!==w)
 dialog.classList.add('worldDetail')
 show(globe(w)+'<div><small>EXOPLANET PROFILE</small><h2>'+w.name+'</h2>'+(w.alias?'<p>Also called '+w.alias+'</p>':'')+
 '<dl>'+facts.map(pair=>field(...pair)).join('')+'</dl>'+
 (w.temp?'<p class="warning">Equilibrium temperature is a radiation balance estimate. Actual surface conditions are unknown.</p>':'')+
 '<h3>Why it is on the list</h3><p>'+evidence(w)+'</p>'+
 '<h3>Research and open questions</h3><p>'+w.note+'</p>'+
 (companions.length?'<h3>Other worlds in this system</h3><div class="neighbors">'+companions.map(c=>'<button data-neighbor="'+worlds.indexOf(c)+'">'+c.name+'</button>').join('')+'</div>':'')+
 '<h3>Sources and further reading</h3><div class="refs">'+refs+
 sourceLink(catalogIndex,'Comparative planet data and references')+
 sourceLink('https://ui.adsabs.harvard.edu/search/q='+encodeURIComponent('abs:"'+w.name+'"')+'&sort=date%20desc','Latest papers in NASA ADS')+'</div><p class="warning">Illustrative artwork. No confirmed surface water or life.</p></div>')
}
worldCards.onclick=e=>{
 const b=e.target.closest('[data-world]')
 if(b)inspectWorld(worlds[b.dataset.world])
}
const articleClick=$('article').onclick
$('article').onclick=e=>{
 const neighbor=e.target.closest('[data-neighbor]')
 if(neighbor)inspectWorld(worlds[neighbor.dataset.neighbor])
 else articleClick(e)
}
dialog.onclose=()=>dialog.classList.remove('worldDetail')
$('#method').onclick=()=>{
 dialog.classList.add('worldDetail')
 show('<div><small>EXOPLANETS</small><h2>What makes a candidate?</h2>'+
 '<p>The habitable zone, also called the Goldilocks zone, is the range of orbits where a suitable atmosphere might allow liquid water on a rocky surface. It moves with the star’s luminosity and spectrum. None of these profiles confirms life.</p>'+
 '<h3>Scope of the archive</h3><p>This December 2026 snapshot covers both tables of the linked comparative list, plus selected ocean-world and boundary cases. It is an editorial selection. Catalogs disagree over signals, planet sizes and how far the zone extends.</p>'+
 '<h3>Small and larger worlds</h3><p>We use the Arecibo size guideline of up to 1.6 Earth radii, or a minimum mass up to 3 Earth masses if radius is unknown, for small worlds. Larger worlds may have deep oceans or thick gas layers.</p>'+
 '<h3>Borderline and under review</h3><p>Borderline covers unusual orbits, uncertain heating and size exceptions. Under review includes unconfirmed candidates and detections questioned in the literature. These labels describe our reading of the evidence. They are not official NASA classifications or odds of finding life.</p>'+
 '<h3>Reading the numbers</h3><p>One light-year is the distance light travels in a year. One astronomical unit (AU) is about the distance between Earth and the Sun. Orbital size is the semimajor axis. The discovery year uses the catalog announcement or first published report. Estimates are rounded and can differ by study.</p>'+
 '<p>Transits measure dips in starlight and usually constrain radius. Radial velocity tracks the motion of a star and usually gives a lower limit on mass. A missing value means we have no reliable measurement in this edition.</p>'+
 '<h3>Reference catalogs</h3><div class="refs">'+sourceLink(nasaZone,'NASA · Habitable zones')+sourceLink(lab,'University of Puerto Rico · Habitable Worlds Catalog')+sourceLink(catalogIndex,'Comparative list and candidate tables')+sourceLink('https://exoplanetarchive.ipac.caltech.edu/','NASA Exoplanet Archive')+'</div></div>')
}
$('.planetGrid').onclick=e=>{
 const pick=e.target.closest('[data-solar]')
 if(pick)show($('#planet'+pick.dataset.solar).innerHTML)
}
function switchPage(planetMode,cosmic=false,solar=false){
 $('#solarPage').hidden=!solar
 $('#solarTab').classList.toggle('on',solar)
 $('#cosmicPage').hidden=!cosmic
 $('.search').hidden=cosmic||solar
 $('#cosmicTab').classList.toggle('on',cosmic)
 if(cosmic||solar){
  for(const id of ['all','saved','exoTab'])$('#'+id).classList.remove('on')
  $('#missionPage').hidden=$('#worldPage').hidden=true
  return
 }
 if(viewingPlanets!==planetMode){
  if(planetMode)missionQuery=search.value
  else planetQuery=search.value
  search.value=planetMode?planetQuery:missionQuery
 }
 viewingPlanets=planetMode
 $('#missionPage').hidden=planetMode
 $('#worldPage').hidden=!planetMode
 $('#exoTab').classList.toggle('on',planetMode)
 $('#all').classList.toggle('on',!planetMode&&!savedOnly)
 $('#saved').classList.toggle('on',!planetMode&&savedOnly)
 search.placeholder=planetMode?'Search planet, star, year':missionInput
 search.setAttribute('aria-label',search.placeholder)
 search.oninput=planetMode?renderWorlds:render
 if(planetMode)renderWorlds()
}
for(const field of [...planetFields,worldOrder])field.oninput=renderWorlds
$('#worldClear').onclick=()=>{
 search.value=''
 planetFields.forEach(f=>f.value='')
 worldOrder.selectedIndex=0
 renderWorlds()
}
$('#exoTab').onclick=()=>switchPage(true)
for(const id of ['all','saved','about']){
 const original=$('#'+id).onclick
 $('#'+id).onclick=()=>{
  switchPage(false)
  original()
 }
}

// Keep the standalone file and the served site on the same shareable route.
if(typeof window!=='undefined'){
 const navigate=()=>{
  if(dialog.open)dialog.close()
  switchPage(location.hash==='#exoplanets',['#blog','#cosmic-future'].includes(location.hash),location.hash==='#solar-system')
  window.scrollTo(0,0)
 }
 $('#solarTab').onclick=()=>{location.hash='solar-system'}
 $('#cosmicTab').onclick=()=>{location.hash='cosmic-future'}
 $('#exoTab').onclick=()=>{
  switchPage(true)
  if(location.hash!=='#exoplanets')location.hash='exoplanets'
 }
 for(const id of ['all','saved','about']){
  const openMissions=$('#'+id).onclick
  $('#'+id).onclick=()=>{
   if(['#blog','#cosmic-future','#exoplanets','#solar-system'].includes(location.hash))history.replaceState(null,'',location.href.split('#')[0])
   openMissions()
  }
 }
 window.addEventListener('hashchange',navigate)
 if(['#blog','#cosmic-future','#exoplanets','#solar-system'].includes(location.hash))navigate()
}

function setupCosmicFuture(){
 const eras=[...document.querySelectorAll('.future dl>div')]
 const choices=[...document.querySelectorAll('#fateChoices button')]
 const panels=[...document.querySelectorAll('#fatePanels>div')]
 if(!eras.length||!choices.length)return
 const slider=$('#era')
 function setEra(index){
  const i=Math.max(0,Math.min(index,eras.length-1))
  slider.value=i
  slider.setAttribute('aria-valuetext',eras[i].querySelector('dt').textContent)
  eras.forEach((row,j)=>row.hidden=i!==j)
  $('#earlier').disabled=i===0
  $('#later').disabled=i===eras.length-1
  $('#eraCount').textContent=(i+1)+' / '+eras.length
 }
 slider.max=eras.length-1
 slider.oninput=()=>setEra(Number(slider.value))
 $('#earlier').onclick=()=>setEra(Number(slider.value)-1)
 $('#later').onclick=()=>setEra(Number(slider.value)+1)
 setEra(0)
 $('#eraControls').hidden=false
 function chooseFate(i){
  choices.forEach((button,j)=>button.setAttribute('aria-pressed',String(i===j)))
  panels.forEach((panel,j)=>panel.hidden=i!==j)
 }
 choices.forEach((button,i)=>button.onclick=()=>chooseFate(i))
 chooseFate(0)
 $('#fateChoices').hidden=false
 for(const [button,target] of [['#toTimeline','.future'],['#toFates','#fates']]){
  $(button).onclick=()=>{
   $(target).focus({preventScroll:true})
   $(target).scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  }
 }
}
setupCosmicFuture()
