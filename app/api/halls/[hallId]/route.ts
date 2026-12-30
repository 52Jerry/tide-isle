import { env } from 'cloudflare:workers';
import { getChatGPTUser,chatGPTSignInPath,chatGPTSignOutPath } from '../../../chatgpt-auth';
import { handleHalls } from '../../../../lib/hall-api.mjs';
export const dynamic='force-dynamic';
async function hall(request:Request,context:{params:Promise<{hallId:string}>}){const {hallId}=await context.params;const path='/hall/'+encodeURIComponent(hallId);return handleHalls(request,{database:env.DB,identity:await getChatGPTUser(),signInPath:chatGPTSignInPath(path),signOutPath:chatGPTSignOutPath('/hall')},hallId);}
export const GET=hall;export const POST=hall;
