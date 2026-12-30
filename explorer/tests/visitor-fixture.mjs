// A transaction model for domain tests; real native scheduling is covered by
// the external three-engine, three-document browser probes.
const databases=new WeakMap();
export function memoryOptions(storage){
 if(!databases.has(storage))databases.set(storage,{value:undefined,fail:false,writes:0});
 const db=databases.get(storage);
 return{target:null,runTransaction:async(change,{readOnly=false}={})=>{const next=change(structuredClone(db.value));if(!readOnly){if(db.fail)throw Error('quota');db.value=structuredClone(next);db.writes++;}return next;}};
}
export const memoryDatabase=storage=>{memoryOptions(storage);return databases.get(storage)};
