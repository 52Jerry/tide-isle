import { env } from 'cloudflare:workers';
import { getChatGPTUser } from '../../../../chatgpt-auth';
import { handleHallPet } from '../../../../../lib/hall-pet-api.mjs';

export const dynamic = 'force-dynamic';

async function pet(request: Request, { params }: { params: Promise<{ hallId: string }> }) {
  return handleHallPet(request, {
    database: env.DB,
    identity: await getChatGPTUser(),
    hallId: (await params).hallId,
  });
}

export const GET = pet;
export const PUT = pet;
