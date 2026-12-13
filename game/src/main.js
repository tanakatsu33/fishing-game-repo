import {createWorld,pressAction,releaseAction,updateWorld} from './world.js';
import {drawGame} from './render.js';
import {stageShot} from './shots.js';
const canvas=document.getElementById('game'),c=canvas.getContext('2d');
const params=new URLSearchParams(location.search);
const parsedSeed=Number(params.get('seed'));
let state=createWorld(params.has('seed')&&Number.isFinite(parsedSeed)?parsedSeed:Math.floor(Math.random()*1e8));
let best=0;try{best=Number(localStorage.getItem('stillwater-best'))||0;}catch{}
state.best=best;
const shot=params.get('shot');let held=false,last=performance.now();
function announce(){document.getElementById('status').textContent=state.message;}
function down(){if(held)return;if(state.screen==='end'){state=createWorld(Date.now());state.best=best;}held=true;pressAction(state);announce();}
function up(){held=false;releaseAction(state);}
canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);down();});
canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();state.aim=Math.max(230,Math.min(870,(e.clientX-r.left)*1280/r.width));});
window.addEventListener('keydown',e=>{if(['Space','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();if(e.repeat)return;if(e.code==='Space')down();if(e.code==='KeyP')state.paused=!state.paused;if(e.code==='KeyE'&&state.screen==='play')state.screen='end';if(e.code==='ArrowLeft')state.aim=Math.max(230,state.aim-60);if(e.code==='ArrowRight')state.aim=Math.min(870,state.aim+60);});
window.addEventListener('keyup',e=>{if(e.code==='Space')up();});
window.addEventListener('blur',()=>{up();if(state.screen==='play')state.paused=true;});
let oldMessage='';
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;updateWorld(state,dt,held);if(state.screen==='end'&&state.total>best){best=state.total;state.best=best;try{localStorage.setItem('stillwater-best',String(best));}catch{}}if(state.message!==oldMessage){announce();oldMessage=state.message;}drawGame(c,state);requestAnimationFrame(frame);}
if(shot){stageShot(shot,state);drawGame(c,state);requestAnimationFrame(()=>{drawGame(c,state);window.__shotReady=true;});}else requestAnimationFrame(frame);
// Read-only state inspection for local smoke tests; no alternate game rules.
window.stillwater={get state(){return state;}};
