export const MEMORY_FACES=[
  {key:'fox',icon:'🦊',name:'小狐狸'},{key:'rabbit',icon:'🐰',name:'小兔子'},
  {key:'whale',icon:'🐳',name:'小鲸鱼'},{key:'bird',icon:'🐦',name:'小鸟'}
];

export function readMemoryRound(value,{completed=false}={}){
  const {deck,matched,flipped,moves}=value??{};
  if(!Array.isArray(deck)||deck.length!==8||!Array.isArray(matched)||matched.length>8||(matched.length===8)!==completed
    ||!Array.isArray(flipped)||flipped.length>1||!Number.isSafeInteger(moves)||moves<matched.length/2)return null;
  if(!MEMORY_FACES.every(({key})=>deck.filter(face=>face===key).length===2))return null;
  const selected=[...matched,...flipped];
  if(new Set(selected).size!==selected.length||selected.some(index=>!Number.isInteger(index)||index<0||index>=deck.length))return null;
  for(const index of matched){
    if(!matched.some(other=>other!==index&&deck[other]===deck[index]))return null;
  }
  return {deck:[...deck],matched:[...matched],flipped:[...flipped],moves};
}
