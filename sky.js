// Original pixel landscape, rendered on a fixed grid.
const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d')
let seed=773
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function box(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.floor(x),Math.floor(y),w,h)}
const sky=ctx.createLinearGradient(0,0,0,116)
;['#10132e','#232050','#463578','#995289','#f77c86','#ffbf8a'].forEach((c,i)=>sky.addColorStop(i/5,c))
box(0,0,540,160,sky)
for(let i=0;i<240;i++){
 let x=rand()*540,y=rand()*81
 box(x,y,1,1,'rgba(255,245,240,'+rand()+')')
 if(i%21===0){box(x-1,y,3,1,'#ffdcca88');box(x,y-1,1,3,'#ffdcca88')}
}
for(let i=0;i<3;i++)for(let j=0;j<18;j++)box([265,463,323][i]-j,[29,19,10][i]+j*.45,2,1,'rgba(255,227,242,'+(18-j)/24+')')
for(let i=-26;i<=26;i++){
 let r=Math.round(Math.sqrt(700-i*i))
 if(i===10||i===16||i===21||i===22)continue
 box(379-r,82+i,r*2,1,i<0?'#fff2ba':i<10?'#ffda93':'#ffac89')
}
for(let i=0;i<39;i++){
 let x=rand()*540,y=47+rand()*55
 for(let j=0;j<13;j++)box(x+rand()*40,y+rand()*5,Math.ceil(rand()*26),rand()<.5?1:2,y>77?'#ffaca25c':'#c37ac139')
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
ridge([[0,92],[210,85],[255,69],[276,85],[302,73],[320,91],[330,88],[357,104],[380,108],[409,91],[421,94],[456,59],[503,83],[540,53]],'#794576')
ridge([[0,89],[208,74],[284,101],[303,92],[357,112],[400,110],[434,96],[461,83],[477,91],[540,58]],'#493566',5)
box(0,113,540,47,'#694e89')
for(let i=0;i<1250;i++){
 let y=rand()*47,x=rand()*540
 box(x,y+113,Math.ceil(rand()*14),1,Math.abs(x-379)<rand()*(50-y*.6)?'#ff9a99':'#b37fab70')
}
for(let i=0;i<98;i++)box(373+rand()*22-11,113+rand()*36,Math.ceil(rand()*15),1,'#ffcf9d')
ridge([[0,90],[195,99],[246,94],[291,109],[332,119],[360,127],[400,139],[459,103],[512,84],[540,70]],'#25234e',10)
// water
for(let i=0;i<280;i++)box(347+rand()*57,129+rand()*9,Math.ceil(rand()*12),1,'#c085ae77')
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
// Traveler with a windblown scarf
const sprite=[
'        rrrrrr','       rrrrrrrr','      rroooooorr','     rroo######r','     ro##y##y##r','     ro########r','      r########','rrr   rrrrrrrrrr','  rrrrrroooorrr','    rr##bb##rrr','      ##bb###rrr','     y##bb##yrrr','     ##bbbb##rrrr','     ########rrrr','      ##  ##','     ###  ###']
sprite.forEach((row,y)=>[...row].forEach((k,x)=>{if(k!=' ')box(415+x,96+y,1,1,({r:'#e74255',o:'#ff895f','#':'#101126',y:'#ffd99d',b:'#51436d'})[k])}))
for(let i=0;i<38;i++)box(435+rand()*95,91+rand()*42,1,1,'#ffa474')
