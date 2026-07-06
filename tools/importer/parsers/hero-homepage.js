/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-homepage. Base block: hero.
 * Source: https://kaufmanrossin.com/ (.sbc-hero-homepage-kr)
 * Generated: 2026-07-06
 *
 * Library convention (hero): 1 column, 3 rows.
 *   Row 1: block name
 *   Row 2: background image (optional)
 *   Row 3: title (H1) + subheading (paragraph) + CTA links
 * Structure note: two CTA links; a 'RECOGNIZED FOR EXCELLENCE' credentials strip
 * renders beneath as part of the hero variant, so it is appended to the content cell.
 */
export default function parse(element, { document }) {
  // Row 2: background image (the hero photo).
  // On the scraped source it is an <img>; on the live page it is a CSS
  // background-image on .sbc-hero-homepage-kr__hero (declared in an inline
  // <style> block). Try the <img> first, then fall back to the CSS url().
  const heroEl = element.querySelector('.sbc-hero-homepage-kr__hero');
  let bgSrc = null;

  const rawImage = element.querySelector('.sbc-hero-homepage-kr__hero > img, .sbc-hero-homepage-kr__hero img, img');
  if (rawImage) {
    bgSrc = rawImage.getAttribute('src')
      || rawImage.getAttribute('data-src')
      || rawImage.getAttribute('data-lazy-src')
      || rawImage.getAttribute('data-original');
  }

  // Fallback 1: inline style attribute on the hero element.
  if (!bgSrc && heroEl) {
    const inlineBg = heroEl.getAttribute('style') || '';
    const m = inlineBg.match(/background-image\s*:\s*url\((['"]?)(.*?)\1\)/i);
    if (m) bgSrc = m[2];
  }

  // Fallback 2: <style> blocks anywhere in the document. The live page declares
  // the hero background as CSS scoped to the section id, in a <style> block that
  // lives outside the section element, so search the whole document.
  if (!bgSrc) {
    const styleText = Array.from(
      (element.ownerDocument || document).querySelectorAll('style'),
    )
      .map((s) => s.textContent)
      .join('\n');
    const rule = styleText.match(/\.sbc-hero-homepage-kr__hero\s*\{[^}]*?background-image\s*:\s*url\((['"]?)(.*?)\1\)/i)
      || styleText.match(/background-image\s*:\s*url\((['"]?)([^)]*(?:lifestylle|hero)[^)]*)\1\)/i);
    if (rule) bgSrc = rule[2];
  }

  let bgImage = null;
  if (bgSrc) {
    bgImage = document.createElement('img');
    bgImage.src = bgSrc;
    if (rawImage && rawImage.getAttribute('alt')) bgImage.alt = rawImage.getAttribute('alt');
  }

  // Row 3 content.
  const heading = element.querySelector('h1.sbc-hero-homepage-kr__title, h1, .sbc-hero-homepage-kr__title');
  const description = element.querySelector('p.sbc-hero-homepage-kr__description, .sbc-hero-homepage-kr__content p, p');

  // CTA links: flatten inner <span> text into the anchor to preserve link semantics.
  const ctaLinks = Array.from(
    element.querySelectorAll('.sbc-hero-homepage-kr__buttons a, a.btn-kr'),
  ).map((a) => {
    const link = document.createElement('a');
    if (a.href) link.href = a.getAttribute('href');
    const span = a.querySelector('span');
    link.textContent = (span ? span.textContent : a.textContent).trim();
    return link;
  });

  // Credentials strip (RECOGNIZED FOR EXCELLENCE + award items) rendered beneath.
  const credentials = element.querySelector('.sbc-hero-homepage-kr__credentials');

  // Empty-block guard.
  if (!heading && !description && ctaLinks.length === 0 && !bgImage) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  // Row 2: background image (optional).
  if (bgImage) {
    cells.push([bgImage]);
  }

  // Row 3: single cell holding title + subheading + CTAs + credentials.
  const contentCell = [];
  if (heading) contentCell.push(heading);
  if (description) contentCell.push(description);
  contentCell.push(...ctaLinks);
  if (credentials) contentCell.push(credentials);
  cells.push([contentCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-homepage', cells });
  element.replaceWith(block);
}
