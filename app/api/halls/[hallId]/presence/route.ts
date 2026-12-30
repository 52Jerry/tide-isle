import {env} from 'cloudflare:workers';
import {getChatGPTUser} from '../../../../chatgpt-auth';
import {handleHallPresence} from '../../../../../lib/hall-presence-api.mjs';
export const dynamic='force-dynamic';
async function presence(request:Request,context:{params:Promise<{hallId:string}>}){const{hallId}=await context.params;return handleHallPresence(request,{database:env.DB,identity:await getChatGPTUser()},hallId);}
export const GET=presence;export const POST=presence;
