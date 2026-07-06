/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-cta. Base block: hero.
 * Source: https://kaufmanrossin.com/ (.sbc-cta-fullwidth-kr)
 * Generated: 2026-07-06
 *
 * Library convention (hero): 1 column. This is an image-less hero, so there is
 * no background-image row; content goes in a single cell.
 * Structure note: H2 + paragraph + single CTA link. Accent background is
 * supplied by the variant CSS.
 */
export default function parse(element, { document }) {
  const contentCell = [];

  // Heading.
  const heading = element.querySelector('.sbc-cta-fullwidth-kr__title, h2, [class*="__title"]');
  if (heading && heading.textContent.trim()) {
    const h = document.createElement('h2');
    h.textContent = heading.textContent.trim();
    contentCell.push(h);
  }

  // Description paragraph.
  const description = element.querySelector('.sbc-cta-fullwidth-kr__description, .sbc-cta-fullwidth-kr__content p, p');
  if (description && description.textContent.trim()) {
    const p = document.createElement('p');
    p.textContent = description.textContent.trim();
    contentCell.push(p);
  }

  // CTA button(s): flatten inner <span> text into the anchor.
  const ctas = Array.from(element.querySelectorAll('.sbc-cta-fullwidth-kr__button-wrapper a, a.btn-kr'));
  ctas.forEach((a) => {
    const href = a.getAttribute('href');
    if (!href) return;
    const span = a.querySelector('span');
    const link = document.createElement('a');
    link.href = href;
    link.textContent = (span ? span.textContent : a.textContent).trim();
    contentCell.push(link);
  });

  // Empty-block guard.
  if (contentCell.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [[contentCell]];

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-cta', cells });
  element.replaceWith(block);
}
