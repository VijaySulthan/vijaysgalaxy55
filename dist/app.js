const $=s=>document.querySelector(s)
const paths={
 search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
 planet:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M4 13C-7 27 32 4 20 6',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20',
 pulse:'M1 12h6l3-9 4 18 3-9h6',sort:'M3 6h18M3 12h13M3 18h8',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 list:'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13',
 save:'M6 3h12v18l-6-4-6 4z'
}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)))
const filters=[$('#dest'),$('#country'),$('#statusFilter')], search=$('input'),order=$('#order'),cards=$('#cards'),dialog=$('dialog')
let savedOnly=false, bookmarks=new Set()
try{bookmarks=new Set(JSON.parse(localStorage.orbitSaved||'[]'))}catch{}
const flybys={'Voyager 1':['Jupiter','Saturn'],'Voyager 2':['Jupiter','Saturn','Uranus','Interstellar space'],'Pioneer 11':['Jupiter'],'Mariner 10':['Venus'],'New Horizons':['Jupiter'],'Cassini–Huygens':['Jupiter','Venus'],'Galileo':['Venus','Asteroids'],'BepiColombo':['Venus'],'Parker Solar Probe':['Venus'],'MESSENGER':['Venus']}
Object.assign(flybys,{
 'Hera':['Mars'],'Psyche':['Mars'],'Europa Clipper':['Mars'],'JUICE':['Moon','Earth','Venus'],
 'Solar Orbiter':['Venus'],'Ulysses':['Jupiter'],'Vega 1':['Comets'],'Vega 2':['Comets'],
 'Chang’e 2':['Asteroids'],'Deep Space 1':['Comets'],'Zond 3':['Mars'],'Stardust':['Asteroids'],
 'Rosetta':['Mars','Asteroids'],'Hayabusa2':['Earth'],'BepiColombo':['Venus','Earth']
})
const data=missions.map(([name,target,countries,agency,start,end,purpose,result,url],id)=>{
 const status=end==='Active'?'Active':'Completed'
 return {profile:profiles[name],id,name,target,countries,agency,start,end,purpose,result,url,status,tags:[[target,...flybys[name]||[]],countries.split(', '),[status]]}
})
for(const entry of additions){
 const {name,target,countries,end}=entry
 const status=entry.status||(end==='Active'?'Active':end==='Unknown'?'Unverified':'Completed')
 data.push({...entry,id:data.length,status,tags:[[target,...flybys[name]||[]],countries.split(', '),[status]]})
}
for(const m of data)if(m.partners){
 m.tags[1]=[...new Set([...m.tags[1],...m.partners.split(', ')])]
}
const alternateNames={
 'Perseverance':'Mars 2020', 'Curiosity':'Mars Science Laboratory MSL', 'Mangalyaan':'Mars Orbiter Mission MOM',
 'Lunar Reconnaissance Orbiter':'LRO', 'Mars Reconnaissance Orbiter':'MRO', 'Chang’e 4':'Yutu 2',
 'Luna 17':'Lunokhod 1', 'Luna 21':'Lunokhod 2', 'GRAIL':'Gravity Recovery and Interior Laboratory',
 'LADEE':'Lunar Atmosphere and Dust Environment Explorer','ExoMars 2016 · Trace Gas Orbiter':'TGO',
 'MMX':'Martian Moons eXploration', 'Aditya-L1':'Aditya L1', 'James Webb Space Telescope':'JWST',
 'International Space Station':'ISS','Hubble Space Telescope':'HST','Danuri (KPLO)':'Korean Pathfinder Lunar Orbiter',
 'Vostok 1':'Yuri Gagarin', 'Zhurong':'Tianwen 1', 'Hope':'Emirates Mars Mission EMM',
 'Tianwen-1':'天问一号 祝融号 Zhurong','Axiom Mission 4':'Ax-4','Cassini–Huygens':'Titan Enceladus'
}
const priority=['Perseverance','Chandrayaan-3','Tianwen-1','Voyager 1','Chandrayaan-2','Apollo 11','Hayabusa2','Hope','Mars Express']
function rank(m){
 const i=priority.indexOf(m.name)
 return i<0?priority.length+m.id:i
}
const clean=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'')
const aliases={'United States':'USA','United Arab Emirates':'UAE','Soviet Union':'USSR','United Kingdom':'UK','South Korea':'Republic of Korea','Czech Republic':'Czechia',Turkey:'Türkiye',Europe:'ESA'}
for(const m of data){
 m.keywords=[m.name,m.agency,m.start.slice(0,4),...m.tags[0],...m.tags[1],alternateNames[m.name],...m.tags[1].map(c=>aliases[c]||''),m.purpose,m.result,m.kind,...(m.profile||m.milestone||[]).slice(0,4)].filter(Boolean).join(' ')
}
for(const m of data)m.normalized=clean(m.keywords)
const counts=new Map()
for(const m of data)for(const c of m.tags[1])counts.set(c,(counts.get(c)||0)+1)
const roster=[...unMembers,'Vatican City','Palestine'].sort()
const others=[...counts.keys()].filter(c=>!roster.includes(c)).sort()
const gaps=roster.filter(c=>!counts.has(c))
filters.forEach((el,i)=>[...new Set(data.flatMap(m=>m.tags[i]))].sort().forEach(v=>el.add(new Option(v,v))))
function photo(m){
 const index=({'Perseverance':0,'Chandrayaan-3':1,'Voyager 1':2,'Voyager 2':2,'James Webb Space Telescope':4})[m.name]??(['Apollo 11','Apollo 12','Apollo 14','Apollo 15','Apollo 16','Apollo 17'].includes(m.name)?6:({Mars:12,Moon:13,Earth:3,Saturn:5,Sun:7,Asteroids:8,Comets:8,Venus:9,Mercury:10,Neptune:11,Jupiter:14,'Deep space':4})[m.target]??3)
 const y=index<6?[16.5,83.5][Math.floor(index/3)]:[10,50,90][Math.floor(index/3)-2]
 return '<div class="photo" style="background-image:url('+(index<6?2:3)+'.jpg);--x:'+([.25,50,99.75][index%3])+'%;--y:'+y+'%;--list-y:'+(index<6?[4,96][Math.floor(index/3)]:[2,50,98][Math.floor(index/3)-2])+'%"></div>'
}
const badge=m=>'<span class="badge '+m.status.toLowerCase()+'">'+m.status+'</span>'
function render(){
 const q=search.value.trim().toLowerCase()
 const normalized=clean(q),parts=q.split(/\s+/).map(clean).filter(Boolean)
 const matches=data.filter(m=>(!savedOnly||bookmarks.has(m.name))&&filters.every((el,i)=>!el.value||m.tags[i].includes(el.value))&&(!q||m.keywords.toLowerCase().includes(q)||(normalized&&m.normalized.includes(normalized))||(parts.length>1&&parts.every(p=>m.normalized.includes(p)))))
 matches.sort([ (a,b)=>rank(a)-rank(b),(a,b)=>b.start.localeCompare(a.start),(a,b)=>a.start.localeCompare(b.start),(a,b)=>a.name.localeCompare(b.name)][order.selectedIndex])
 $('h2').innerHTML=(savedOnly?'Saved missions':'Missions')+'<em>'+matches.length+'</em>'
 $('#clear').hidden=!q&&!filters.some(el=>el.value)
 cards.innerHTML=matches.map(m=>{
 const saved=bookmarks.has(m.name)
 return '<div class="card"><div class="media">'+photo(m)+badge(m)+'</div><button class="bookmark '+(saved?'marked':'')+'" aria-pressed="'+saved+'" aria-label="Save '+m.name+'" data-save="'+m.id+'">'+icon('save')+'</button><div class="info"><div class="meta">'+icon('planet')+m.target+'<span>'+m.start.slice(0,4)+'</span></div><button class="title" data-id="'+m.id+'">'+m.name+'</button><div class="row">'+m.agency+' · '+m.countries+'</div><p class="teaser">'+m.purpose+'</p></div></div>'
 }).join('')||'<p>'+(savedOnly&&!bookmarks.size?'Use the bookmark on a mission to save it here.':'No missions match. Try another search or reset your filters.')+'</p>'
}
const date=v=>new Date(v).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
function show(html){
 $('article').innerHTML=html
 dialog.showModal()
 dialog.scrollTop=0
}
cards.onclick=e=>{
 const btn=e.target.closest('button')
 if(!btn)return
 if(btn.dataset.save){
 const name=data[btn.dataset.save].name
 if(bookmarks.has(name))bookmarks.delete(name)
 else bookmarks.add(name)
 try{localStorage.orbitSaved=JSON.stringify([...bookmarks])}catch{}
 render()
 $('[data-save="'+btn.dataset.save+'"]')?.focus({preventScroll:true})
 return
 }
 const m=data[btn.dataset.id]
 const active=m.end==='Active', end=active?'2026-12-16':m.end
 const exact=/^\d{4}-\d{2}-\d{2}$/.test(end)
 const days=(Date.parse(end)-Date.parse(m.start))/86400000
 const brief={'Vostok 1':'108 minutes','Shenzhou 5':'21 hours','Friendship 7':'4 h 55 min','Freedom 7':'15 minutes','STS-51L Challenger':'73 seconds'}
 let duration=brief[m.name]||(exact?(days===0?'Same day':days.toLocaleString('en-US')+(days===1?' day':' days')):'Unverified')
 
 
 if(!exact && /^\d{4}(-\d{2})?$/.test(end)){
  const months=end.length===7
  const last=months?new Date(Date.UTC(+end.slice(0,4),+end.slice(5),0)):new Date(end+'-12-31')
  const low=Math.max(0,(Date.parse(end)-Date.parse(m.start))/86400000)
  const high=(last.getTime()-Date.parse(m.start))/86400000
  duration=low ? low.toLocaleString('en-US')+'–'+high.toLocaleString('en-US')+' days' : 'Up to '+high+' days'
 }
 const [kind,hardware,when,event,source]=m.profile||[m.kind,...(m.milestone||[])]
 const links=[...new Set([source,m.url,m.secondary,m.statusSource].filter(url=>url&&!/index.html$|Archives.html$|missions.html$|deep-space-exploration\/$/.test(url)))]
 const citations=links.map(url=>{
   const host=new URL(url).hostname.replace(/^(www|science|global)\./,'')
   const label=host.includes('wikipedia')?'Satellite index':url.includes('chronology_')?'Mission timeline':host.includes('un.org')||host.includes('unoosa')?'UN document':'Reference'
   return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} · ${host}</a>`
 }).join('')
 const endLabel=m.orbital?'Atmospheric reentry':active?'Active at the archive date':m.status==='Unsuccessful'?'Mission lost or ended':'End of the recorded mission phase'
 const dates=exact?`<li><time>${date(end)}</time>${endLabel}</li>`:end==='!'?'<li>The launch or departure failed. Exact duration unavailable.</li>':end==='Ended'?'<li>The satellite reentered the atmosphere. The precise date is unverified.</li>':end==='Unknown'?'<li>Current operating status and end date unverified.</li>':`<li><time>${end}</time>${endLabel}. The exact day is unavailable.</li>`
 show(`<div class="media">${photo(m)}${badge(m)}</div><div>
 <div class="meta">${icon('planet')}${m.tags[0].join(' · ')}</div>
 <h2>${m.name}</h2><p>${m.agency} · ${m.countries}</p>
 <dl><div><dt>Mission type</dt><dd>${kind}</dd></div><div><dt>${m.orbital?'Launch to reentry':'Duration'}</dt><dd>${duration}</dd></div></dl>
 ${m.partners?'<h3>Contributing countries</h3><p>'+m.partners+'</p>':''}<h3>Purpose</h3><p>${m.purpose}</p>
 ${hardware?`<h3>Spacecraft and operations</h3><p>${hardware}</p>`:''}
 <h3>Flight timeline</h3>
 <ol><li><time>${date(m.start)}</time>${m.name==='OSIRIS-APEX'?'Extended mission began':m.end==='!'?'Launch attempt':'Launch'}</li>
 ${when?`<li><time>${when}</time>${event}</li>`:''}${dates}</ol>
 <h3>Results and milestones</h3><p>${m.result}</p>
 <h3>Sources</h3><div class="refs">${citations}</div></div>`)
}
const countryRows=names=>names.map(c=>`<button data-country="${c}">${c} <b>${counts.get(c)}</b></button>`).join('')
$('#about').onclick=()=>show(`<div class="coverage"><small>ORBIT ARCHIVE</small><h2>Worldwide coverage</h2>
<p>${data.length} records through 16 December 2026. This directory checks all 193 UN members plus the two observer states. Separate listings cover historic programs, regions and European collaborations.</p>
<dl><div><dt>Countries represented</dt><dd>${roster.length-gaps.length} of ${roster.length}</dd></div><div><dt>Unverified statuses</dt><dd>${data.filter(m=>m.status==='Unverified').length}</dd></div></dl>
<details><summary>Planetary coverage checks</summary><p>We matched 52 Mars, 47 Venus and 107 lunar entries from the linked NASA lists. These include selected flybys and failed launches. A parent mission can cover several payloads. This check excludes unnamed lunar attempts, a ground-test loss and future flights.</p></details>
<h3>Browse countries</h3><p>Choose a country to see its records. Shared projects can appear under several countries.</p>
<div class="countries">${countryRows(roster.filter(c=>counts.has(c)))}</div>
<h3>Other programs and regions</h3><div class="countries">${countryRows(others)}</div>
<details><summary>Countries without an entry (${gaps.length})</summary><p>These are gaps in this collection. A country may have research, personnel or instruments on missions listed elsewhere.</p><p>${gaps.join(' · ')}</p></details>
<h3>What counts as a mission?</h3><p>We include landmark exploration, human spaceflight, observatories, national satellite milestones and unsuccessful attempts. Independent payloads and extended missions can have their own profiles. Counts include these records and are not launch totals. The archive is selective for satellites, routine crew rotations and commercial launches.</p>
<h3>Reading the records</h3><p>Country tags cover selected operators, partners and national programs. Europe includes ESA projects. Membership alone does not imply participation. Destinations include selected flybys and intended targets. Dates use UTC where available. Ranges reflect uncertain end dates. Launch to reentry measures time in space, which may exceed the working life of a satellite. Duration covers the displayed phase, ending at retirement, last contact or the archive date. Completed may include partial results. Unverified means that the latest status could not be established. A satellite may still be in orbit after its instruments stop working. Images are illustrative.</p>
<h3>Audit references</h3><div class="refs">
<a href="https://research.un.org/en/unmembers/currentmembers">UN member directory</a>
<a href="https://en.wikipedia.org/wiki/List_of_first_satellites_by_country">National satellite index</a>
<a href="https://science.nasa.gov/moon/missions/">NASA lunar missions</a>
<a href="https://nssdc.gsfc.nasa.gov/planetary/chronology_mars.html">NASA Mars chronology</a>
<a href="https://nssdc.gsfc.nasa.gov/planetary/chronology_venus.html">NASA Venus chronology</a></div></div>`)
$('article').onclick=e=>{
 const country=e.target.closest('[data-country]')?.dataset.country
 if(!country)return
 dialog.close()
 savedOnly=false
 $('#all').classList.add('on')
 $('#saved').classList.remove('on')
 filters.forEach(el=>el.value='')
 search.value=''
 filters[1].value=country
 render()
 $('.filters').scrollIntoView({block:'start'})
}
$('#closeDialog').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
function reset(){filters.forEach(el=>el.value='');search.value='';render()}
$('#clear').onclick=reset
for(const id of ['all','saved'])$('#'+id).onclick=()=>{
 savedOnly=id==='saved'
 $('#all').classList.toggle('on',!savedOnly)
 $('#saved').classList.toggle('on',savedOnly)
 reset()
}
document.querySelectorAll('.views button').forEach((el,i)=>el.onclick=()=>{
 $('.views .on').classList.remove('on')
 el.classList.add('on')
 cards.classList.toggle('list',!!i)
})
for(const el of [...filters,order,search])el.oninput=render
render()
