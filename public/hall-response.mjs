export async function readHallResponse(response){
 if(response.status!==401)return response.json();
 // The hosting layer can return an HTML sign-in page before the hall API runs.
 const value=await response.json().catch(()=>null);
 return typeof value?.message==='string'?value:{error:'sign_in',message:'请重新登录后再进入大厅。'};
}
