// Keep the original opener when a modal flow closes one dialog to open another.
export function createDialogFocus({root=document,onOpen=()=>{},fallbackTarget=()=>null}={}){
 const openers=new WeakMap(),resumeFocus=new WeakMap();let previousDialog=null,clickOpener=null;
 let focusFrame=null;
 function revealDialogFocus(){
  if(typeof globalThis.requestAnimationFrame!=='function')return;
  if(focusFrame!==null)cancelAnimationFrame(focusFrame);
  focusFrame=requestAnimationFrame(()=>{
   focusFrame=null;const target=root.activeElement,dialog=target?.closest?.('dialog[open]');
   if(!dialog||!target.getClientRects?.().length)return;
   const bounds=target.getBoundingClientRect(),port=dialog.getBoundingClientRect(),top=port.top+dialog.clientTop,bottom=Math.min(port.bottom-dialog.clientTop,globalThis.innerHeight);
   if(bounds.top<top+4||bounds.bottom>bottom-4||bounds.left<port.left||bounds.right>port.right)
    target.scrollIntoView({block:bounds.height>bottom-top-8?'center':'nearest',inline:'nearest'});
  });
 }
 root.addEventListener('focusin',revealDialogFocus);
 globalThis.window?.addEventListener('resize',revealDialogFocus);
 root.addEventListener('click',event=>{
  const target=event.target.closest?.('button,a[href],input,select,summary,[tabindex]');
  if(!target||target.disabled)return;
  clickOpener=target;
  // A task keeps the trigger alive through native event listener checkpoints.
  setTimeout(()=>{if(clickOpener===target)clickOpener=null;},0);
 },true);
 function returnTarget(target){
  const seen=new Set();
  while(target){
   const parent=target.closest?.('dialog');
   if(!parent||parent.open)return target;
   if(seen.has(parent))return null;
   seen.add(parent);target=openers.get(parent);
  }
  return null;
 }
 root.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('close',()=>{
  if(root.querySelector('dialog[open]'))return;
  const active=root.activeElement;
  const usable=target=>target?.isConnected&&!target.disabled&&!target.closest?.('[inert]')&&target.getClientRects().length;
  const original=returnTarget(openers.get(dialog));
  const requested=returnTarget(resumeFocus.get(dialog)?.());
  const preferred=usable(requested)?requested:null;
  // The browser may already have focused the opener before dispatching close.
  const restoringOpener=preferred&&active===original;
  if(!restoringOpener&&active!==root.body&&!dialog.contains(active)&&!active?.closest?.('dialog:not([open])'))return;
  const target=preferred??(usable(original)?original:returnTarget(fallbackTarget(original)));
  if(usable(target))target.focus({preventScroll:true});
 }));
 return{open(dialog,{returnFocus}={}){
  onOpen();if(dialog.open)return;
  let target=returnTarget(clickOpener||root.activeElement);
  // Some engines briefly focus body between close() and the next showModal().
  if(!target||target===root.body)target=returnTarget(openers.get(previousDialog))||target;
  openers.set(dialog,target);resumeFocus.set(dialog,returnFocus);previousDialog=dialog;dialog.showModal();
 }};
}
