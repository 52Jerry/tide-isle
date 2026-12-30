import type {Metadata} from 'next';
import {chatGPTSignInPath,chatGPTSignOutPath} from '../chatgpt-auth';
import {HALL_UUID} from '../../lib/hall-http.mjs';
import HallClient from './HallClient';
export const dynamic='force-dynamic';
export const metadata:Metadata={title:'我的大厅 · 潮汐岛',robots:{index:false,follow:false},referrer:'no-referrer'};
export default async function HallHome({searchParams}: {searchParams: Promise<{fromHall?: string | string[]}>}) {
 const {fromHall: candidate} = await searchParams;
 const fromHall = typeof candidate === 'string' && HALL_UUID.test(candidate) ? candidate.toLowerCase() : undefined;
 const returnTo = fromHall ? '/hall?fromHall=' + fromHall : '/hall';
 return <HallClient hallId={null} inviteToken="" fromHall={fromHall}
  signInPath={chatGPTSignInPath(returnTo)} signOutPath={chatGPTSignOutPath('/hall')}/>;
}
