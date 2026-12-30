import {env} from 'cloudflare:workers';
import {getChatGPTUser} from '../../../../chatgpt-auth';
import {handleHallRound} from '../../../../../lib/hall-round-api.mjs';
export const dynamic='force-dynamic';
async function round(request:Request,context:{params:Promise<{hallId:string}>}){const{hallId}=await context.params;return handleHallRound(request,{database:env.DB,identity:await getChatGPTUser()},hallId);}
export const GET=round;export const POST=round;
