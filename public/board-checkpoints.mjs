const GAMES=new Set(['memory','route']);

// One checkpoint per game in the current visitor save. A tab completing an
// older board may only clear the copy it last observed or wrote.
export function createBoardCheckpoints({storage,generation,isCurrent=()=>true}){
 const observed=new Map();
 const key=game=>'blue-isle-board-v1:'+encodeURIComponent(generation)+':'+game;
 function read(game){
  if(!storage||!generation||!GAMES.has(game)||!isCurrent())return null;
  try{
   const raw=storage.getItem(key(game));
   observed.set(game,raw);
   return JSON.parse(raw??'null');
  }catch{return null;}
 }
 function write(game,round){
  if(!storage||!generation||!GAMES.has(game)||!isCurrent())return;
  try{
   const id=key(game);
   if(round){
    const raw=JSON.stringify(round);
    storage.setItem(id,raw);
    observed.set(game,raw);
   }else if(observed.has(game)&&storage.getItem(id)===observed.get(game)){
    storage.removeItem(id);
    observed.delete(game);
   }
  }catch{/* The in-tab game remains available if storage is unavailable. */}
 }
 return {read,write};
}
