export const SPECIES = [
 {name:'Reed bass',color:'#8da97b',min:0.7,max:3.8,rate:12,zone:'REED BEDS'},
 {name:'Rainbow trout',color:'#dc9890',min:0.4,max:2.6,rate:19,zone:'OPEN WATER'},
 {name:'Dusky catfish',color:'#92a5ae',min:1.8,max:6.2,rate:15,zone:'DEEP CHANNEL'},
 {name:'Golden koi',color:'#efbd58',min:1.2,max:4.5,rate:48,zone:'RARE • ALL WATERS'}
];
export function chooseSpecies(random, zone){return random()<0.09?3:zone;}
export function makeCatch(index,random){const s=SPECIES[index];const weight=Math.round((s.min+random()*(s.max-s.min))*100)/100;return {species:index,weight,value:Math.round(weight*s.rate)};}
export function drawFish(c,x,y,size,index,angle=0,shadow=false){const s=SPECIES[index];c.save();c.translate(x,y);c.rotate(angle);c.fillStyle=shadow?'#103f4355':s.color;c.beginPath();c.ellipse(0,0,size,size*0.37,0,0,Math.PI*2);c.fill();c.beginPath();c.moveTo(-size*.8,0);c.lineTo(-size*1.5,-size*.55);c.lineTo(-size*1.4,size*.5);c.closePath();c.fill();if(!shadow){c.fillStyle='#fff5d7';c.beginPath();c.ellipse(size*.45,-size*.06,size*.25,size*.23,0,0,7);c.fill();c.fillStyle='#193c3a';c.beginPath();c.arc(size*.58,-size*.12,size*.07,0,7);c.fill();c.strokeStyle='#254c4777';c.beginPath();c.moveTo(0,-size*.25);c.lineTo(-size*.2,size*.22);c.stroke();}c.restore();}
