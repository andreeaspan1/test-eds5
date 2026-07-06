/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: Kaufman Rossin site-wide cleanup.
 *
 * All selectors below were verified against migration-work/cleaned.html for
 * https://kaufmanrossin.com/. Removes non-authorable site chrome (header,
 * announcement bar, footer) — header/footer are migrated separately — plus
 * trailing marketing/tracking widgets (Marketo forms, reCAPTCHA, DoubleClick /
 * Cookiebot / LiveIntent iframes) that are not page content.
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Non-authorable marketing / tracking widgets. Removed before parsing so
    // they never interfere with block matching. Verified in cleaned.html:
    //   - <div class="announcement-wrapper"> (empty announcement bar, line 2401)
    //   - <div id="rta_contact_us_div"> + <form id="mktoForm_1497"> (footer contact modal)
    //   - trailing <form class="mktoForm ...">, <div id="mktoStyleLoaded">
    //   - reCAPTCHA badge, <div id="captcha">, <textarea class="g-recaptcha-response">
    WebImporter.DOMUtils.remove(element, [
      '.announcement-wrapper',
      '.mktoForm',
      '#mktoStyleLoaded',
      '#rta_contact_us_div',
      '.grecaptcha-badge',
      '#captcha',
      '.g-recaptcha-response',
      // Cookiebot consent dialog + prefetch container (not page content)
      '#CybotCookiebotDialog',
      '#CybotCookiebotDialogBodyUnderlay',
      '[id^="CybotCookiebot"]',
    ]);
  }

  if (hookName === TransformHook.afterTransform) {
    // Non-authorable site chrome and residual non-content elements.
    // Verified in cleaned.html:
    //   - <header> wrapping <section ... class="sbc-kaufman-header"> (lines 1035-2400)
    //   - <section id="sbc-kaufman-footer-block_..."> footer (line 2963); id has a
    //     hashed suffix so match by id prefix
    //   - script/style/noscript/link/iframe tracking + marketing pixels
    //     (DoubleClick, Marketo XDFrame, Cookiebot, LiveIntent — lines 3598-3628)
    WebImporter.DOMUtils.remove(element, [
      'header',
      '[id^="sbc-kaufman-footer-block"]',
      'iframe',
      'script',
      'style',
      'noscript',
      'link',
    ]);
  }
}
