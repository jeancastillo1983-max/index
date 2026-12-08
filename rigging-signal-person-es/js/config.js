/* Runtime configuration. The artifact/preview build swaps this file (tools/build-artifact.js). */
window.FP_CONFIG = {
  videoMode: 'embed',      // 'embed' = YouTube iframe on click (LMS); 'link' = poster opens YouTube in a new tab
  reviewMode: false,       // true = every module and the exam unlocked (stakeholder review)
  sequential: true,        // modules unlock in order; exam unlocks after the last module
  narration: true,         // show Listen buttons (browser text-to-speech) with captions
  brand: { name: 'Upchurch', tagline: 'Capacitación en seguridad', logo: 'assets/img/upchurch-logo.png', logoDark: 'assets/img/upchurch-logo-white.png' }
};
