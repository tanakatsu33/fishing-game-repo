import {pressAction,releaseAction,updateWorld} from './world.js';
import {reelTarget} from './reeling.js';
// A deterministic angler plays the same public rules as a human, then freezes the scene.
export function stageShot(name,s){if(name!=='play'&&name!=='end')return;s.screen='play';let held=false;for(let i=0;i<10800;i++){if(s.phase==='idle'){pressAction(s);held=true;}if(s.phase==='charging'&&s.power>(s.catches.length%3===0?.26:s.catches.length%3===1?.58:.87)){releaseAction(s);held=false;}if(s.phase==='bite')pressAction(s);if(s.phase==='reeling')held=s.tension<reelTarget(s);updateWorld(s,1/60,held);if(name==='play'&&s.catches.length>=3&&s.phase==='reeling'&&s.progress>.5)break;if(s.screen==='end')break;}if(name==='end')s.screen='end';}
