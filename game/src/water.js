import {drawFish} from './species.js';
export function drawLake(c,t){
 const sky=c.createLinearGradient(0,0,0,310);sky.addColorStop(0,'#dfd9b9');sky.addColorStop(1,'#f6e4b7');c.fillStyle=sky;c.fillRect(0,0,960,330);
 c.fillStyle='#f9edbd';c.beginPath();c.arc(748,123,47,0,7);c.fill();
 for(let layer=0;layer<3;layer++){c.fillStyle=['#a6b7a2','#6d9488','#346a65'][layer];c.beginPath();c.moveTo(0,300);for(let x=0;x<=960;x+=12)c.lineTo(x,225+layer*20+Math.sin(x*.009+layer*2)*29+Math.cos(x*.023)*12);c.lineTo(960,350);c.lineTo(0,350);c.fill();}
 for(let x=0;x<960;x+=23){const h=30+((x*17)%53);c.fillStyle='#2c625a';c.beginPath();c.moveTo(x,283);c.lineTo(x+12,283-h);c.lineTo(x+25,283);c.fill();}
 const water=c.createLinearGradient(0,295,0,800);water.addColorStop(0,'#6baca1');water.addColorStop(.3,'#348e8c');water.addColorStop(1,'#123f50');c.fillStyle=water;c.fillRect(0,295,960,505);
 for(let i=0;i<100;i++){const x=(i*137.3)%950,y=310+(i*67.7)%480;c.strokeStyle=i%3?'#b6dbc51b':'#e7eac83c';c.lineWidth=1;c.beginPath();c.moveTo(x+Math.sin(t+i)*5,y);c.lineTo(x+18+(i%5)*9+Math.sin(t+i)*5,y);c.stroke();}
 for(let i=0;i<13;i++){const x=100+(i*137+Math.sin(t*.4+i)*35)%770,y=360+(i*47)%300;drawFish(c,x,y,14+i%4*3,i%3,Math.sin(i+t*.3)*.3,true);}
 // Reed banks and the timber casting pier frame the lake.
 for(let side=0;side<2;side++)for(let i=0;i<24;i++){const x=side?915+i*3:i*4,y=590+(i*17)%160;c.strokeStyle=i%2?'#a3aa60':'#557d58';c.lineWidth=3;c.beginPath();c.moveTo(x,y+45);c.quadraticCurveTo(x-14,y-15,x+Math.sin(i)*17,y-70);c.stroke();}
 c.fillStyle='#2b4140';c.beginPath();c.moveTo(265,800);c.lineTo(345,646);c.lineTo(540,646);c.lineTo(636,800);c.fill();
 for(let i=0;i<7;i++){const y=653+i*23;c.fillStyle=i%2?'#a78359':'#b59063';c.beginPath();c.moveTo(342-i*12,y);c.lineTo(542+i*14,y);c.lineTo(554+i*14,y+20);c.lineTo(332-i*12,y+20);c.fill();c.fillStyle='#654f3c';c.fillRect(370-i*7,y+7,4,3);c.fillRect(510+i*8,y+7,4,3);}
 // A small creel and thermos.
 c.fillStyle='#bd9f64';c.fillRect(373,698,48,32);c.strokeStyle='#685f41';for(let i=0;i<6;i++){c.beginPath();c.moveTo(375,702+i*5);c.lineTo(419,702+i*5);c.stroke();}c.fillStyle='#d6d5b7';c.fillRect(449,700,13,29);c.fillStyle='#304f4a';c.fillRect(449,696,13,7);
}
