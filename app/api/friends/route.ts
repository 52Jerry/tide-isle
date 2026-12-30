import {env} from 'cloudflare:workers';
import {getChatGPTUser} from '../../chatgpt-auth';
import {handleFriends} from '../../../lib/friends-api.mjs';
export const dynamic='force-dynamic';
async function friends(request:Request){return handleFriends(request,{database:env.DB,identity:await getChatGPTUser()});}
export const GET=friends;export const POST=friends;
