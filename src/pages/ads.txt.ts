import type { APIRoute } from 'astro';
import { adsEnabled, adsensePublisherId } from '../config/ads';

// Generates /ads.txt from src/config/ads.ts so the publisher ID lives in one place.
// f08c47fec0942fa0 is Google's fixed certification authority ID.
export const GET: APIRoute = () => {
  const body = adsEnabled
    ? `google.com, ${adsensePublisherId}, DIRECT, f08c47fec0942fa0\n`
    : '# AdSense not configured yet: set adsense.client in src/config/ads.ts\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
