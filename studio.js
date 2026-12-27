// A night shift for the red-hooded traveler from the home page.
const ctx = document.querySelector('.profile canvas').getContext('2d')
const ink='#0c0e19', shadow='#19182f', wood='#48314d', light='#ffae78'
function rect(x,y,w,h,color) {
  ctx.fillStyle=color
  ctx.fillRect(x,y,w,h)
}
let seed=51
function random(n) {
  seed=seed*16807%2147483647
  return Math.floor(seed/2147483647*n)
}
const sky=ctx.createLinearGradient(0,4,0,91)
;['#171936','#32316a','#78457e','#ff8675'].forEach((c,i)=>sky.addColorStop(i/3,c))
rect(6,6,168,88,sky)
for(let i=0;i<130;i++){
  const x=random(164)+8,y=random(52)+7
  rect(x,y,1,1,i%3?'#b3b4f9':'#fff8e4')
  if(i%13===0){rect(x-1,y,3,1,'#ffdecb');rect(x,y-1,1,3,'#ffdecb')}
}
for(let i=-11;i<=11;i++){
  const r=Math.round(Math.sqrt(126-i*i))
  rect(131-r,29+i,r*2,1,'#ffe8ac')
}
for(let i=0;i<25;i++)rect(6+random(143),38+random(27),5+random(20),1,'#f1a0cd55')
for(let j=0;j<2;j++){
  for(let x=6;x<168;){
    const w=5+random(9),y=48+12*j+random(21)
    const c=j?'#232045':'#493466'
    rect(x,y,w,94-y,c)
    if(random(3)===0)rect(x+3,y-6,1,6,c)
    for(let a=x+1;a<x+w-1;a+=3)for(let b=y+2;b<90;b+=4)
      if(!random(4))rect(a,b,1,2,random(2)?'#eb9b8c':'#9580cc')
    x+=w+1
  }
}
for(let x of [5,48,106,170]){
  rect(x,5,5,88,shadow);rect(x,6,1,86,'#654267')
}
rect(5,5,170,3,shadow)
rect(5,90,170,20,shadow)
rect(3,94,174,7,wood)
rect(3,94,174,1,light)
rect(3,100,174,2,ink)
rect(8,102,8,20,shadow)
rect(149,102,22,19,shadow)
rect(155,106,9,2,wood)
// Monitor, source and keyboard
rect(67,83,10,10,ink);rect(59,92,27,2,ink)
rect(34,39,65,48,ink);rect(35,39,63,1,'#aa8aac')
rect(37,42,59,40,'#1c2040');rect(37,42,59,4,'#47406e')
;['#ff786a','#ffce87','#b1f67d'].forEach((c,i)=>rect(39+i*3,43,2,2,c))
for(let i=0;i<8;i++){
  const x=41+[0,3,6,6,3,3,6,0][i],y=49+i*4
  rect(x,y,7,2,i%2?'#91bafb':'#f383c8')
  rect(x+9,y,6+random(14),2,i%3?'#aeea99':'#ffc387')
  rect(x+30,y,random(10),2,'#b694e0')
}
rect(91,84,3,1,'#acf575')
rect(49,91,40,3,ink);rect(50,90,38,2,'#9382ae')
for(let x=52;x<87;x+=4)rect(x,90,1,2,shadow)
// Plant and steaming mug
for(let i=0;i<10;i++)rect(12+random(13),72+random(10),4,8,['#417970','#76ae74','#a5df8a'][i%3])
rect(14,84,12,10,'#b15957');rect(13,83,14,3,'#ffa466')
rect(33,84,10,10,'#f3c59f');rect(41,86,5,6,'#f3c59f');rect(42,87,3,4,wood)
rect(36,78,1,4,'#c8c3fa');rect(38,75,1,3,'#c8c3fa')
// Hood, headphones and scarf
const colors={x:ink,r:'#db3955',d:'#8a274b',o:'#ff855f',y:'#ffe098',b:'#534776',p:'#8575b3',g:'#b1f67d'}
const traveler=[
'      xxxxxxxx','    xxooooorrrxx','   xoorrrrrrrrdxx','  xorrxxxxxxxrrrdx',' xorrxpppppppxrrdx',
' xorxpxxxxxxxpxrdx','xorrpxxxxxxxxpxrdx','xrrpxxxxxxxxxpxrdx','xoxxxyxxxyxxxbbxdx',
'xrxxxyxxxyxxbpbbxx','xrxxxxxxxxxxbpgbxx',' xxxxxxxxxxxbpbbxx',' xooooorrrrrrbbxx',
'  xrrrrrrrrrdddx','   xddddddddrrrxx','  xbbbbbbxxxddrrxx',' xppbbbbbxbxxxdrrox',
' xbbbbbbbxbbxxddrrx','xpppbbbbbxbpxxxddrx','xyyyxxxxxyyyx xxddx','xxxx    xxxxx  xxxx']
traveler.forEach((row,y)=>[...row].forEach((c,x)=>{if(colors[c])rect(98+x*2,54+y*2,2,2,colors[c])}))
rect(96,96,45,32,ink);rect(98,96,41,24,'#27203e')
rect(98,96,41,2,'#58416c');rect(100,98,37,2,'#40315a')
for(let i=0;i<5;i++)rect(102+7*i,103,3,9,'#1a192f')
for(let y=0;y<18;y++)rect(0,110+y,180,1,'rgba(12,14,25,'+y/18+')')

// Monitor cursor, drifting steam and the traveler's blink.
const room = ctx.getImageData(0,0,180,136)
window.drawScene = t => {
  ctx.putImageData(room,0,0)
  if(t%1 < .6) rect(42,80,4,1,'#aeea99')
  if(t%5.1 < .16) {
    rect(108,70,2,3,ink)
    rect(116,70,2,3,ink)
  }
  for(let i=0;i<10;i++) {
    const k=(t*5+i*1.7)%17
    rect(37+Math.round(1.6*Math.sin(k*.6+t)),82-Math.floor(k),1,2,'rgba(245,221,255,'+(.65-k/27)+')')
  }
  for(let i=0;i<8;i++)rect(14+i*21,15+i*13%29,1,1,'rgba(255,237,199,'+(.5+.5*Math.sin(2*t+i))+')')
}
