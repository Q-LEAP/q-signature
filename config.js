/* Shared Q-Leap data and the banners offered in the form.
   To add a banner: put a 1200 × 240 px PNG in assets/ (shown at 600 × 120)
   and add an entry below; set `active: false` to hide one that is over.
   Signature images are absolute https addresses in an unlisted folder of
   q-leap.eu (assets/images/s/<random>/, linked nowhere on the site): Outlook
   for Mac breaks images that are embedded or that it caches itself.
   A banner with `parts` is cut in two images side by side, each with its own
   link (`image`/`link` then only serve the preview in the form). */
window.QLEAP_SIGNATURE = {
  PUBLIC_URL: 'https://q-leap.github.io/q-signature/',
  company: {
    name: 'Q-Leap',
    phone: '+352 20 21 17',
    address: '10B rue des Mérovingiens, L-8070 Bertrange',
    website: 'www.q-leap.eu',
    websiteUrl: 'https://www.q-leap.eu/',
    logo: 'https://q-leap.eu/assets/images/s/aadfd3345382700f/q-leap-q.png',
    logoWidth: 56,
    logoHeight: 70
  },
  banners: [
    {
      id: 'qbot-qguard',
      active: true,
      image: 'assets/banner-qbot-qguard-v3.png',
      width: 600,
      height: 120,
      link: 'https://q-bot.eu/',
      label: { fr: 'Q-Bot · Q-Guard (nos produits)', en: 'Q-Bot · Q-Guard (our products)' },
      alt: 'Q-Bot and Q-Guard by Q-Leap',
      parts: [
        {
          image: 'https://q-leap.eu/assets/images/s/aadfd3345382700f/banner-qbot-v3.png',
          link: 'https://q-bot.eu/',
          alt: 'Q-Bot: 2FA test automation on real smartphones · Book a demo · q-bot.eu',
          width: 300
        },
        {
          image: 'https://q-leap.eu/assets/images/s/aadfd3345382700f/banner-qguard-v3.png',
          link: 'https://q-guard.app/',
          alt: 'Q-Guard: test cases from real user journeys · Discover Q-Guard · q-guard.app',
          width: 300
        }
      ]
    },
    {
      id: 'lste-2026',
      active: false,
      image: 'https://q-leap.eu/assets/images/s/aadfd3345382700f/banner-lste-2026.png',
      width: 600,
      height: 120,
      link: 'https://www.lste.lu/register/',
      label: { fr: 'LSTE 2026 · 26 novembre (billet gratuit)', en: 'LSTE 2026 · 26 November (free ticket)' },
      alt: 'LSTE 2026, Luxembourg Software Testing Event, 26 November 2026 · Free ticket'
    }
  ]
};
