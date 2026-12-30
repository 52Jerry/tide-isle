import { env } from 'cloudflare:workers';
import { getChatGPTUser, chatGPTSignInPath, chatGPTSignOutPath } from '../../chatgpt-auth';
import { handleVisitorAccount } from '../../../lib/visitor-account-api.mjs';
export const dynamic = 'force-dynamic';
async function account(request: Request) {
  // Owner identity comes exclusively from Sites dispatch, never application cookies.
  return handleVisitorAccount(request, {
    database: env.DB,
    identity: await getChatGPTUser(),
    signInPath: chatGPTSignInPath('/explore.html'),
    signOutPath: chatGPTSignOutPath('/explore.html'),
  });
}
export const GET = account;
export const POST = account;
export const PUT = account;
