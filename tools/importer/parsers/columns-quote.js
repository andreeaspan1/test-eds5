/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-quote. Base block: columns.
 * Source: https://kaufmanrossin.com/ (.sbc-content-callout-quote)
 * Generated: 2026-07-06
 *
 * Structure note: single-cell callout — quote heading + attribution paragraph.
 * The quote-mark motif and accent background are supplied by the variant CSS,
 * so the decorative fa-quote-left icon is not emitted.
 */
export default function parse(element, { document }) {
  const contentCell = [];

  // Quote text (styled as a heading). Use the heading element directly to
  // avoid matching the .title-cont wrapper (which also contains the attribution).
  const quote = element.querySelector('h2.title, h2, blockquote');
  if (quote && quote.textContent.trim()) {
    const h = document.createElement('h2');
    h.textContent = quote.textContent.trim();
    contentCell.push(h);
  }

  // Attribution paragraph — preserve the <strong> name emphasis.
  const attribution = element.querySelector('p.details, .title-cont p, p');
  if (attribution && attribution.textContent.trim()) {
    const p = document.createElement('p');
    p.innerHTML = attribution.innerHTML.trim();
    contentCell.push(p);
  }

  // Empty-block guard.
  if (contentCell.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [[contentCell]];

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-quote', cells });
  element.replaceWith(block);
}
