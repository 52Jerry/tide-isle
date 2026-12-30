import { env } from 'cloudflare:workers';
import { chatGPTSignInPath, chatGPTSignOutPath, getChatGPTUser } from '../../chatgpt-auth';
import { handlePetAccount } from '../../../lib/pet-account-api.mjs';

export const dynamic = 'force-dynamic';

async function account(request: Request) {
  return handlePetAccount(request, {
    database: env.DB,
    identity: await getChatGPTUser(),
    signInPath: chatGPTSignInPath('/pet-island?pet-account=1'),
    signOutPath: chatGPTSignOutPath('/pet-island'),
  });
}

export const GET = account;
export const POST = account;
export const PUT = account;
