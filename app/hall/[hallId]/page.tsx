import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {chatGPTSignInPath,chatGPTSignOutPath} from '../../chatgpt-auth';
import {HALL_UUID,HALL_INVITE_TOKEN} from '../../../lib/hall-http.mjs';
import HallClient from '../HallClient';
export const dynamic='force-dynamic';
export const metadata:Metadata={title:'海风客厅 · 潮汐岛',robots:{index:false,follow:false},referrer:'no-referrer'};
export default async function HallPage({params,searchParams}:{params:Promise<{hallId:string}>,searchParams:Promise<{invite?:string|string[]}>}){
 const {hallId}=await params;if(!HALL_UUID.test(hallId))notFound();
 const query=await searchParams,invite=typeof query.invite==='string'&&HALL_INVITE_TOKEN.test(query.invite)?query.invite:'';
 const returnTo='/hall/'+hallId+(invite?'?invite='+invite:'');
 return <HallClient hallId={hallId} inviteToken={invite} signInPath={chatGPTSignInPath(returnTo)} hallSignInPath={chatGPTSignInPath('/hall/'+hallId)} signOutPath={chatGPTSignOutPath('/hall')}/>;
}
