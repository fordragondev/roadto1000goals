/// <reference types="astro/client" />

declare global {
  interface Window {
    dataLayer: unknown[];
    adsbygoogle: unknown[];
  }
  var dataLayer: unknown[];
}

export {};
