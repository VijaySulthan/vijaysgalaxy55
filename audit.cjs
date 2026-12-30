const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const elements = {}
const document = {
  querySelectorAll: () => [],
  querySelector: k => elements[k] ??= { value:'', selectedIndex:0, add(){},focus(){},showModal(){},classList:{add(){},remove(){},toggle(){}},setAttribute(){} }
}
const ctx=vm.createContext({localStorage:{},document,Option:function(){},URL})
for(const file of ['data','profiles','catalog','app','worlds','explore']){
 vm.runInContext(fs.readFileSync(path.join(__dirname,'dist',file+'.js'),'utf8'),ctx,{filename:file})
}
const {data,roster,unMembers,gaps,counts,others,cards,filters,search,reset,render}=vm.runInContext('({data,roster,unMembers,gaps,counts,others,cards,filters,search,reset,render})',ctx)
assert.equal(new Set(unMembers).size,193)
assert.equal(new Set(roster).size,195)
assert.equal(new Set(data.map(m=>m.name)).size,data.length)
for(const m of data){
 assert(m.purpose && m.result && m.agency && m.name,m.name)
 assert(/^https?:$/.test(new URL(m.url).protocol),m.url)
 if(m.secondary) new URL(m.secondary)
 assert(new Date(m.start).toISOString().slice(0,10)===m.start && m.start<='2026-12-16',m.name)
 if(m.end.length===10)assert(m.start<=m.end && m.end<='2026-12-16',m.name)
 cards.onclick({target:{closest:()=>({dataset:{id:String(m.id)}})}})
 const html=elements.article.innerHTML
 assert(html.includes(m.result)&&html.includes('href="https://')&&!/NaN|undefined|Invalid Date/.test(html),m.name)
}
for(const [country,total] of counts){
 filters[1].value=country
 render()
 assert.equal(cards.innerHTML.match(/class="card"/g)?.length,total,country)
}
reset()
for(const [planet,country,name] of [['Mars','China','Tianwen-1'],['Mars','China','Yinghuo-1'],['Mars','India','Mangalyaan'],['Moon','India','Chandrayaan-2'],['Moon','Pakistan','ICUBE-Qamar'],['Uranus','United States','Voyager 2'],['Moon','South Korea','Danuri']]){
 filters[0].value=planet
 filters[1].value=country
 render()
 assert(cards.innerHTML.includes(name),name)
}
reset()
for(const [q,name] of [['Tianwen 1','Tianwen-1'],['Zhurong','Tianwen-1'],['Chang\'e 4','Chang’e 4'],['Gagarin','Vostok 1']]){
 search.value=q
 render()
 assert(cards.innerHTML.includes(name),name)
}
reset()
elements['#about'].onclick()
assert(elements.article.innerHTML.includes('Countries without an entry'))
cards.onclick({target:{closest:()=>({dataset:{save:'1'}})}})
assert(ctx.localStorage.orbitSaved.includes('Chandrayaan-3'))
const summary={}
for(const m of data)summary[m.status]=(summary[m.status]||0)+1
console.log({records:data.length,represented:roster.length-gaps.length,gaps:gaps.length,others,summary})
const csv=[['Country or program','Scope','Records','Missions'],...[...roster,...others].map(c=>[c,unMembers.includes(c)?'UN member':others.includes(c)?'Other program or region':'Observer state',counts.get(c)||0,data.filter(m=>m.tags[1].includes(c)).map(m=>m.name).join(' | ')])]
fs.writeFileSync(path.join(__dirname,'..','Coverage.csv'),csv.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\n'))
const targets=require('./chronologies.json')
for(const [target,names] of Object.entries(targets)){
  for(const name of names)assert(data.some(m=>m.name===name&&m.tags[0].includes(target)),target+' missing '+name)
  console.log(target,names.length,'chronology matches')
}
const sourceCSV=[['Name','Destination tags','Country tags','Agency','Launch or phase start','Status','End or last contact','Type','Purpose','Results','References']]
for(const m of data){
  const links=[...new Set([m.url,m.profile?.[4],m.milestone?.[3],m.secondary,m.statusSource].filter(Boolean))]
  for(const link of links) assert.equal(new URL(link).protocol,'https:',link)
  sourceCSV.push([m.name,m.tags[0].join(', '),m.tags[1].join(', '),m.agency,m.start,m.status,
    ['Unknown','Active','!','Ended'].includes(m.end)?'':m.end,m.kind||m.profile[0],m.purpose,m.result,links.join(' | ')])
}
fs.writeFileSync(path.join(__dirname,'..','Missions.csv'),sourceCSV.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\n'))
const single=path.join(__dirname,'..','Orbit.html')
if(fs.existsSync(single)){
 const html=fs.readFileSync(single,'utf8')
 const app=vm.createContext({localStorage:{},document,Option:function(){},URL})
 for(const [,src] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(src,app)
 assert.equal(vm.runInContext('data.length',app),data.length)
 assert(!html.includes('src="catalog.js"'))
 assert.equal(html.match(/data:image\/jpeg/g).length,4)
 assert(elements['#cards'].innerHTML.includes('Tianwen-1'))
 console.log('Offline scripts and images checked')
}
const {worlds,worldMatches,inspectWorld,planetFields,worldOrder,renderWorlds}=vm.runInContext('({worlds,worldMatches,inspectWorld,planetFields,worldOrder,renderWorlds})',ctx)
assert.equal(new Set(worlds.map(w=>w.name)).size,worlds.length)
assert(worlds.length>=95)
elements['#exoTab'].onclick()
assert.equal(elements['#worldPage'].hidden,false)
assert.equal(elements['#missionPage'].hidden,true)
const groups={}
const planets=[['Name','Host','Stellar class','Light-years','Report year','Method','Period (days)','Semimajor axis (AU)','Radius (Earth)','Mass (Earth)','Minimum mass only','Flux (Earth)','Equilibrium (K)','Group','Research notes','Links']]
for(const w of worlds){
 assert(w.ly>0&&w.days>0&&w.year>=1992&&w.year<=2026&&w.note.length>70,w.name)
 assert(w.links.length&&w.host&&w.type&&w.group,w.name)
 for(const link of w.links)assert.equal(new URL(link).protocol,'https:')
 assert(worldMatches(w,w.name.toLowerCase()))
 inspectWorld(w)
 const html=elements.article.innerHTML
 assert(html.includes(w.name)&&html.includes(w.note)&&html.includes(w.links[0])&&!/NaN|undefined|Invalid Date/.test(html),w.name)
 groups[w.group]=(groups[w.group]||0)+1
 planets.push([w.name,w.host,w.type,w.ly,w.year,w.method,w.days,w.au,w.radius,w.mass,w.method==='Radial velocity'?'Yes':'No',w.flux,w.temp,w.group,w.note,w.links.join(' | ')])
}
for(const [i,k] of ['group','type','method'].entries()){
 for(const value of new Set(worlds.map(w=>w[k]))){
  planetFields[i].value=value
  renderWorlds()
  assert.equal(elements['#worldCards'].innerHTML.match(/class="card"/g)?.length,worlds.filter(w=>w[k]===value).length,value)
 }
 planetFields[i].value=''
}
search.value='TRAPPIST-1'
search.oninput()
assert.equal(elements['#worldCards'].innerHTML.match(/class="card"/g).length,4)
elements['#worldClear'].onclick()
worldOrder.selectedIndex=1
renderWorlds()
assert.equal(elements['#worldCards'].innerHTML.match(/data-world="(\d+)"/)[1],String(worlds.findIndex(w=>w.name==='Proxima Centauri b')))
elements['#method'].onclick()
assert(elements.article.innerHTML.includes('Arecibo'))
elements['#all'].onclick()
assert.equal(elements['#missionPage'].hidden,false)
assert.equal(elements['#worldPage'].hidden,true)
assert(elements['#cards'].innerHTML.includes('Tianwen-1'))
console.log(worlds.length,'exoplanet profiles checked',groups)
fs.writeFileSync(path.join(__dirname,'..','Exoplanets.csv'),planets.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\n'))

const standalone=fs.readFileSync(path.join(__dirname,'..','Orbit.html'),'utf8')
const location={hash:'#blog'}
let navigate
const browser=vm.createContext({localStorage:{},document,Option:function(){},URL,location,
 window:{location,scrollTo(){},addEventListener(type,fn){if(type==='hashchange')navigate=fn}},
 history:{replaceState(){location.hash=''} }})
for(const [,src] of standalone.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(src,browser)
assert.equal(elements['#cosmicPage'].hidden,false)
assert.equal(elements['.search'].hidden,true)
location.hash='#exoplanets'
navigate()
assert.equal(elements['#worldPage'].hidden,false)
assert.equal(elements['#cosmicPage'].hidden,true)
elements['#cosmicTab'].onclick()
assert.equal(location.hash,'cosmic-future')
location.hash='#cosmic-future'
location.href='file:///Orbit.html#blog'
navigate()
elements['#all'].onclick()
assert.equal(elements['#missionPage'].hidden,false)
assert.equal(elements['.search'].hidden,false)
assert.equal(elements['#cosmicPage'].hidden,true)
console.log('Cosmic Future navigation checked')
assert(standalone.includes('data:image/png;base64,'+fs.readFileSync(path.join(__dirname,'dist','cosmos.png')).toString('base64')))
assert.equal(standalone.match(/class="cosmicArt /g).length,3)
const eraRows=Array.from({length:6},(_,i)=>({querySelector:()=>({textContent:String(i)})}))
const outcomes=[{},{},{}]
const choices=outcomes.map(()=>({setAttribute(k,v){this[k]=v}}))
document.querySelectorAll=k=>({'.future dl>div':eraRows,'#fateChoices button':choices,'#fatePanels>div':outcomes}[k]||[])
vm.runInContext('setupCosmicFuture()',browser)
for(let i=0;i<6;i++){
 assert.deepEqual(eraRows.map(row=>row.hidden),eraRows.map((_,j)=>i!==j))
 elements['#later'].onclick()
}
assert(elements['#later'].disabled)
elements['#earlier'].onclick()
assert(!eraRows[4].hidden)
elements['#era'].value='0'
elements['#era'].oninput()
assert(elements['#earlier'].disabled)
choices.forEach((button,i)=>{
 button.onclick()
 assert.deepEqual(outcomes.map(row=>row.hidden),outcomes.map((_,j)=>i!==j))
 assert.equal(button['aria-pressed'],'true')
})
console.log('Timeline, scenarios and embedded artwork checked')
location.hash='#solar-system'
navigate()
assert.equal(elements['#solarPage'].hidden,false)
assert.equal(elements['#missionPage'].hidden,true)
assert.equal(elements['.search'].hidden,true)
const solarTemplates=[...standalone.matchAll(/<template id="planet(\d)">(.*?)<\/template>/gs)]
assert.equal(solarTemplates.length,8)
for(const [,i,profile] of solarTemplates){
 document.querySelector('#planet'+i).innerHTML=profile
 elements['.planetGrid'].onclick({target:{closest:()=>({dataset:{solar:i}})}})
 assert(elements.article.innerHTML.includes('<h2>'+['Mercury','Venus','Earth','Mars','Jupiter','Saturn','Uranus','Neptune'][i]+'</h2>'))
}
location.hash='#exoplanets'
navigate()
assert(elements['#solarPage'].hidden&&!elements['#worldPage'].hidden)
console.log('Solar System navigation and eight planet profiles checked')
