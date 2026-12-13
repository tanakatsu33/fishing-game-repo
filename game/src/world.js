import {createRandom} from './random.js';
import {beginCast,releaseCast,updateCasting} from './casting.js';
import {hookFish,updateReeling} from './reeling.js';
export function createWorld(seed=1){return {random:createRandom(seed),screen:'title',phase:'idle',time:180,clock:0,phaseTime:0,power:0,aim:630,bobber:{x:635,y:390},zone:1,catches:[],total:0,fish:1,progress:0,tension:.5,reelTime:0,paused:false,message:'Hold Space or mouse to charge your first cast.'};}
export function pressAction(s){if(s.screen!=='play'){s.screen='play';return;}if(s.paused)return;if(s.phase==='idle')beginCast(s);else if(s.phase==='bite')hookFish(s);else if(s.phase==='caught'){s.phase='idle';s.message='Another story awaits. Hold to cast.';}}
export function releaseAction(s){if(s.phase==='charging')releaseCast(s);}
export function updateWorld(s,dt,held){if(s.screen!=='play'||s.paused)return;s.clock+=dt;s.time=Math.max(0,s.time-dt);s.phaseTime+=dt;updateCasting(s,dt);updateReeling(s,dt,held);if(s.phase==='caught'&&s.phaseTime>3){s.phase='idle';s.message='Hold to cast again. Explore another depth.';}if(s.time===0)s.screen='end';}
