/**
 * Google AdSense configuration.
 *
 * While `client` is empty, no AdSense script is loaded, no ads are rendered
 * and /ads.txt is not generated, so the site is safe to deploy as-is.
 *
 * Once AdSense approves the site:
 *  1. Set `client` to your publisher ID, e.g. "ca-pub-1234567890123456".
 *  2. Create two "Display ad" units in AdSense (Ads → By ad unit) and paste
 *     their data-ad-slot numbers into `slots` below.
 */
export const adsense = {
  client: 'ca-pub-9497484351079420',
  slots: {
    /** Between the goal counter and the goal list (currently disabled in Layout.astro). */
    afterHero: '',
    /** Below the goal list, above the footer. */
    beforeFooter: '8274241993',
  },
} as const;

export type AdSlotName = keyof typeof adsense.slots;

export const adsEnabled = /^ca-pub-\d{10,20}$/.test(adsense.client);

/** Publisher ID in the "pub-…" form that ads.txt expects. */
export const adsensePublisherId = adsense.client.replace(/^ca-/, '');
