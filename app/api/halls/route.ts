import { env } from 'cloudflare:workers';
import { getChatGPTUser,chatGPTSignInPath,chatGPTSignOutPath } from '../../chatgpt-auth';
import { handleHalls } from '../../../lib/hall-api.mjs';
export const dynamic='force-dynamic';
async function halls(request:Request){return handleHalls(request,{database:env.DB,identity:await getChatGPTUser(),signInPath:chatGPTSignInPath('/hall'),signOutPath:chatGPTSignOutPath('/hall')});}
export const GET=halls;export const POST=halls;export const PUT=halls;
