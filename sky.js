// Original pixel landscape, rendered on a fixed grid.
const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d')
let seed=773
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function box(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.floor(x),Math.floor(y),w,h)}
function paintLandscape(day){
seed=773
const sky=ctx.createLinearGradient(0,0,0,116)
const colors=day?['#14234a','#20467d','#387eb5','#68b6d4','#acdedd','#fff2c1']:['#10132e','#232050','#463578','#995289','#f77c86','#ffbf8a']
colors.forEach((c,i)=>sky.addColorStop(i/5,c))
box(0,0,540,160,sky)
for(let i=0;i<240;i++){
 let x=rand()*540,y=rand()*81
 if(day){rand();continue}
 box(x,y,1,1,'rgba(255,245,240,'+rand()+')')
 if(i%21===0){box(x-1,y,3,1,'#ffdcca88');box(x,y-1,1,3,'#ffdcca88')}
}
for(let i=-26;i<=26;i++){
 let r=Math.round(Math.sqrt(700-i*i))
 if(day){box(379-r,54+i,r*2,1,"#fff6c7");continue}
 if(i===10||i===16||i===21||i===22)continue
 box(379-r,82+i,r*2,1,i<0?'#fff2ba':i<10?'#ffda93':'#ffac89')
}
for(let i=0;i<39;i++){
 let x=rand()*540,y=47+rand()*55
 for(let j=0;j<13;j++)box(x+rand()*40,y+rand()*5,Math.ceil(rand()*26),rand()<.5?1:2,day?'#ffffff57':y>77?'#ffaca25c':'#c37ac139')
}
function pine(x,y,h,c){
 box(x,y-h,1,h,c)
 for(let k=3;k<h*.9;k++){
 let w=Math.floor(k*.24*(.4+rand()*.6))
 box(x-w,y-h+k,w+1,1,c);box(x,y-h+k,Math.ceil(w*rand()+.3),1,c)
 }
}
function ridge(points,c,trees=0){
 let n=1,d=0
 for(let x=0;x<540;x++){
 if(x>points[n][0])n++
 let [a,b]=points[n-1],[u,v]=points[n]
 d=d*.78+rand()*2-1
 let y=Math.floor(b+(v-b)*(x-a)/(u-a)+d)
 box(x,y,1,160-y,c)
 if(trees&&rand()<.35)pine(x,y+2,Math.floor(3+rand()*trees),c)
 }}
ridge([[0,92],[210,85],[255,69],[276,85],[302,73],[320,91],[330,88],[357,104],[380,108],[409,91],[421,94],[456,59],[503,83],[540,53]],day?'#5687a2':'#794576')
ridge([[0,89],[208,74],[284,101],[303,92],[357,112],[400,110],[434,96],[461,83],[477,91],[540,58]],day?'#355b80':'#493566',5)
box(0,113,540,47,day?'#387298':'#694e89')
for(let i=0;i<1250;i++){
 let y=rand()*47,x=rand()*540
 box(x,y+113,Math.ceil(rand()*14),1,Math.abs(x-379)<rand()*(50-y*.6)?day?'#fff1bc':'#ff9a99':day?'#99ddf470':'#b37fab70')
}
for(let i=0;i<98;i++)box(373+rand()*22-11,113+rand()*36,Math.ceil(rand()*15),1,day?'#fff7da':'#ffcf9d')
ridge([[0,90],[195,99],[246,94],[291,109],[332,119],[360,127],[400,139],[459,103],[512,84],[540,70]],'#25234e',10)
// water
for(let i=0;i<280;i++)box(347+rand()*57,129+rand()*9,Math.ceil(rand()*12),1,day?'#a2e6ff77':'#c085ae77')
const shade=ctx.createLinearGradient(0,0,350,0)
shade.addColorStop(0,'#0d1026eb');shade.addColorStop(.54,'#11102aa8');shade.addColorStop(1,'#19112d00')
box(0,0,540,160,shade)
const ink='#0c0e20'
ridge([[0,105],[60,129],[194,138],[256,122],[291,134],[323,134],[338,146],[377,145],[413,122],[456,105],[488,98],[540,77]],ink,13)
for(let x of [1,16,31,226,242,252,264,282,472,489,496,513,530,538])pine(x,x>450?107:137,Math.floor(22+rand()*40),ink)
for(let x=397;x<474;x++){
 let y=113-Math.floor((x-397)*.09)+Math.floor(rand()*2)
 box(x,y,1,47,ink);box(x,y,1,1,'#d16989')
 if(rand()<.5)box(x,y-2,1,2,'#392447')
 if(x<416)box(x,y+4,1,Math.floor(rand()*12),'#29203c')
}
}
// Traveler with a windblown scarf
const sprite=[
'        rrrrrr','       rrrrrrrr','      rroooooorr','     rroo######r','     ro##y##y##r','     ro########r','      r########','rrr   rrrrrrrrrr','  rrrrrroooorrr','    rr##bb##rrr','      ##bb###rrr','     y##bb##yrrr','     ##bbbb##rrrr','     ########rrrr','      ##  ##','     ###  ###']
// Cache the terrain. Only the light, ripples and sprite need updating.
const landscape = document.createElement('canvas')
landscape.width=540
landscape.height=160
const timeMenu=document.querySelector('.time')
let phase, lastTime=1, timer
function localPhase(hour){
  if(hour<6 || hour>=19) return 'night'
  return hour<17 ? 'day' : 'dusk'
}
function syncTime(){
  clearTimeout(timer)
  const now=new Date()
  const automatic=timeMenu.value==='auto'
  const next=automatic ? localPhase(now.getHours()) : timeMenu.value
  timeMenu.options[0].textContent=!automatic ? '자동' : '자동 · '+({day:'낮',dusk:'노을',night:'밤'})[localPhase(now.getHours())]
  if(next!==phase){
    phase=next
    paintLandscape(phase==='day')
    landscape.getContext('2d').drawImage(canvas,0,0)
    window.drawScene(lastTime)
  }
  if(automatic && !document.hidden)
    timer=setTimeout(syncTime,60000-now.getSeconds()*1000-now.getMilliseconds())
}
const stars = Array.from({length:92},()=>[Math.floor(rand()*540),Math.floor(rand()*53),rand()*7])
const palette={r:'#f64455',o:'#ff925e','#':'#101126',y:'#ffe195',b:'#51436d'}
window.drawScene=t=>{
  const night=phase==='night', day=phase==='day'
  lastTime=t
  ctx.drawImage(landscape,0,0)
  if(night) {
    ctx.globalCompositeOperation='multiply'
    box(0,0,540,160,'#556eff')
    ctx.globalCompositeOperation='source-over'
    for(let i=-26;i<=26;i++) {
      const width=Math.round(Math.sqrt(700-i*i))
      box(379-width,82+i,2*width,1,'#e0efff')
    }
    for(const [x,y,w] of [[367,69,6],[365,74,10],[389,79,7],[376,90,4]])box(x,y,w,3,'#c2d7fb')
  }
  if(!day) for (const [x,y,p] of stars) {
    ctx.globalAlpha=.48+.46*Math.sin(t*1.9+p)
    box(x,y,1,1,'#fffbea')
    if(p>6.5&&ctx.globalAlpha>.75){ box(x-1,y,3,1,'#fff9de'); box(x,y-1,1,3,'#fff9de') }
  }
  ctx.globalAlpha=1
  if(!day) for(let i=0;i<3;i++) {
    const k=(t+3*i)%10
    if(k>1.5)continue
    for(let j=0;j<23;j++) {
      ctx.globalAlpha=(1-j/23)*Math.sin(k*Math.PI/1.5)
      box([327,500,404][i]-k*68+j,11+31*k-j*.46,2,1,'#ffeed8')
    }
  }
  ctx.globalAlpha=1
  for(let i=0;i<18;i++){
    const phase=t*1.7+i*7.2
    box(372+8*Math.sin(phase*.55),114+i%11,3+Math.round(2*Math.sin(phase)),1,night?'#badfff':'#ffe4a3')
  }
  // Small hand-drawn towers on the distant ridge.
  for(const [x,y,w] of [[298,76,5],[304,68,6],[311,78,4],[316,74,5]]){
    box(x,y,w,95-y,'#483365')
    for(let j=0;j<5;j++)box(x+Math.floor(j/2),y-j,w-2*Math.floor(j/2),1,'#30224b')
    box(x+2,y+2,1,2,night?'#ffdc7e':'#ffab7f')
  }
  // Cloth trails behind the hood. Feet stay planted on the ledge.
  for(let i=0;i<15;i++)box(421-i,103+Math.sin(i*.45-4*t)*(i*.14),1,2,'#f64455')
  sprite.forEach((row,y)=>[...row].forEach((k,x)=>{
    if(k===' '||(x<6&&y>=7&&y<10))return
    box(415+x,96+y-(y<10&&t%3<1.2?1:0),1,1,k==='y'&&t%4<.16?palette['#']:palette[k])
  }))
  if(!day) for(let i=0;i<40;i++){
    const u=(i*.618+t*.056)%1
    ctx.globalAlpha=Math.sin(u*Math.PI)
    box(405+i*73%121+Math.sin(i+t)*3,129-u*42,1,1,i%2?'#ffb85c':'#fff7a1')
  }
  ctx.globalAlpha=1
}
timeMenu.hidden=false
timeMenu.onchange=syncTime
document.addEventListener('visibilitychange',syncTime)
window.addEventListener('pageshow',syncTime)
syncTime()
