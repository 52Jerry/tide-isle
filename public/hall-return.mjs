import {WORLD_BOUNDS} from './island-data.mjs?v=assets-v4312';
import {ARCHITECTURE} from './architecture-spec.mjs?v=assets-v4312';
import {normalizeCameraLook} from './camera-view-state.mjs';
import {PLACE_GAMES} from './adventure-data.mjs?v=assets-v4312';

const KEY = 'blue-isle-hall-return-v1';
const RELOAD_KEY = 'blue-isle-round-reload-v1';
const GUEST_KEY = 'blue-isle-guest-scene-v1';
const VIEWS = new Set(['portrait','first','third','follow','overview','bird','free']);
const ACTIVITIES = new Set(['roaming','hub','hunt','memory','route','result']);
function validDestination(value){
 if(typeof value!=='string')return null;
 if(Object.hasOwn(ARCHITECTURE,value))return value;
 if(value.startsWith('game:')&&Object.hasOwn(PLACE_GAMES,value.slice(5)))return value;
 return null;
}

function sceneSnapshot(pose,rounds,destination){
 if(destination)return {pose,rounds,destination};
 return pose||rounds?{pose,rounds}:null;
}

export function normalizeRoamingPose(pose) {
  if (!pose) return null;
  const {x,z,heading,view,zoom} = pose;
  if (![x,z,heading,zoom].every(Number.isFinite) || !VIEWS.has(view)) return null;
  if ((x/WORLD_BOUNDS.walkX)**2 + (z/WORLD_BOUNDS.walkZ)**2 > 1 || zoom < .6 || zoom > 2.5) return null;
  const look=normalizeCameraLook(view,pose.look);
  return {x,z,heading:Math.atan2(Math.sin(heading),Math.cos(heading)),view,zoom,...(look&&{look})};
}

export function rememberHallReturn(storage, pose, {rounds=null,destination=null,activity=null,workspace=null,generation,puzzle=null}={}) {
  try {
    const snapshot=activitySnapshot(normalizeRoamingPose(pose),rounds,validDestination(destination),activity);
    if (snapshot) storage?.setItem(KEY, JSON.stringify({...snapshot,workspace,generation,puzzle}));
    else storage?.removeItem(KEY);
  } catch {}
}

export function takeHallReturn(storage, search, {back=false,workspace=null,generation,puzzle=null}={}) {
  const params = new URLSearchParams(search);
  if (params.has('hall') || (!back && params.get('from') !== 'hall')) return null;
  try {
    const raw = storage?.getItem(KEY);
    storage?.removeItem(KEY);
    const saved=JSON.parse(raw??'null');
    const pose=normalizeRoamingPose(saved?.pose??saved);
    if(!saved||saved.workspace!==workspace||saved.generation!==generation)return sceneSnapshot(pose,null,null);
    let rounds=saved.rounds??null,activity=saved.activity;
    if((saved.puzzle??null)!==puzzle){
      const result=rounds?.result?.game!=='route'?rounds?.result:null;
      rounds=rounds?.memory||rounds?.hunt||result?{memory:rounds.memory,hunt:rounds.hunt,...(result&&{result})}:null;
      if(activity==='route'||activity==='result'&&!result)activity='roaming';
    }
    return activitySnapshot(pose,rounds,validDestination(saved.destination),activity);
  } catch {
    return null;
  }
}

function activitySnapshot(pose,rounds,destination,activity){
 const scene=sceneSnapshot(pose,rounds,destination);
 if(activity==='result'&&!rounds?.result)activity='roaming';
 if(!ACTIVITIES.has(activity))return scene;
 if(!scene&&activity!=='hub')return null;
 return {...(scene??{pose:null,rounds:null}),activity};
}

export function rememberRoundReload(storage, pose, rounds, scope, {key=RELOAD_KEY,destination=null,activity=null}={}) {
  try {
    const snapshot=activitySnapshot(normalizeRoamingPose(pose),rounds,validDestination(destination),activity);
    if (snapshot) storage?.setItem(key,JSON.stringify({...snapshot,scope}));
    else storage?.removeItem(key);
  } catch {}
}

export function takeRoundReload(storage, {reload,entry,workspace,generation}, key=RELOAD_KEY) {
  try {
    const raw=storage?.getItem(key);
    storage?.removeItem(key);
    if (!reload) return null;
    const saved=JSON.parse(raw??'null'),scope=saved?.scope;
    if (!scope||scope.entry!==entry||scope.workspace!==workspace||scope.generation!==generation) return null;
    const pose=normalizeRoamingPose(saved.pose);
    const rounds=saved.rounds&&typeof saved.rounds==='object'&&!Array.isArray(saved.rounds)?saved.rounds:null;
    return activitySnapshot(pose,rounds,validDestination(saved.destination),saved.activity);
  } catch {
    return null;
  }
}

export function rememberGuestScene(storage, pose, rounds, generation, destination=null) {
  if(pose||rounds||validDestination(destination)){
    rememberRoundReload(storage,pose,rounds??{},{entry:'guest',workspace:null,generation},{key:GUEST_KEY,destination});
  }
}

export function takeGuestScene(storage, generation) {
  return takeRoundReload(storage,{reload:true,entry:'guest',workspace:null,generation},GUEST_KEY);
}
