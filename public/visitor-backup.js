import {RELEASE} from './release-info.js?v=assets-v4312';
import {getStorage,createVisitorArchive,restoreVisitorArchive} from './visitor-data.mjs?v=assets-v4312';
export function initVisitorBackup({toast,getWorld,getStartup=()=>undefined,getLastFailure=()=>null,beforeExport=async()=>{}}){
 document.querySelectorAll('#export-diagnostics,[data-export-diagnostics]').forEach(button=>button.addEventListener('click',()=>{const lastFailure=getLastFailure(),data={format:'blue-isle-diagnostics',release:RELEASE,createdAt:new Date().toISOString(),startup:getStartup(),state:getWorld()?.getDiagnostics()||{scene:'unavailable'},lastFailure},blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='BLUE-ISLE-运行报告.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);toast(lastFailure?'运行报告已保存，包含上次中断场景的历史记录。':'运行报告已保存，不含个人介绍或存档内容。');}));
 document.getElementById('export-save').addEventListener('click',async()=>{const button=document.getElementById('export-save');button.disabled=true;try{const pending=await beforeExport()||{};const blob=new Blob([JSON.stringify(await createVisitorArchive(getStorage(),new Date(),pending),null,2)],{type:'application/json;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='BLUE-ISLE-漫游存档.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);toast(pending.unsaved?'存档已备份。本页仍有未保存的操作，请留意存储提示。':'漫游进度与游戏纪录已备份。');}catch(error){toast(error.message||'当前浏览器无法读取存档。');}finally{button.disabled=false;}});
 for(const input of document.querySelectorAll('#import-save,[data-import-save]')){
  input.addEventListener('change',async()=>{
   const file=input.files?.[0];
   if(!file)return;
   const feedback=input.closest('dialog')?.querySelector('[data-import-message]');
   if(feedback)feedback.hidden=true;
   try{
    if(file.size>131072)throw new Error('存档文件过大，请选择小于 128 KB 的 JSON 文件。');
    input.disabled=true;
    await restoreVisitorArchive(getStorage(),JSON.parse(await file.text()));
    location.reload();
   }catch(error){
    const message=error instanceof SyntaxError?'这不是有效的 JSON 存档。':error.message||'当前浏览器无法恢复存档。';
    if(feedback){feedback.textContent=message;feedback.hidden=false;}
    else toast(message);
   }finally{input.value='';input.disabled=false;}
  });
 }
 return{showRecoveryReport:available=>document.querySelectorAll('[data-recovery-diagnostics]').forEach(element=>element.hidden=!available)};
}
