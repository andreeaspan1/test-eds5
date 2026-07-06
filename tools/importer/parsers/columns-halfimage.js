/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-halfimage. Base block: columns.
 * Source: https://kaufmanrossin.com/ (.sbc-half-image-copy-kr)
 * Generated: 2026-07-06
 *
 * Library convention (columns): flexible; here 2 columns, 1 content row.
 * Structure note: cell = text (eyebrow + heading + paragraph + CTA buttons)
 * and cell = image. Column ORDER depends on the layout modifier:
 *   .sbc-half-image-copy-kr--image-right  -> [text, image]  (copy left)
 *   .sbc-half-image-copy-kr--image-left   -> [image, text]  (copy right)
 * The DOM order is always image-col then content-col, so ordering is derived
 * from the modifier class, defaulting to [text, image].
 */
export default function parse(element, { document }) {
  // Image cell: prefer the visible image, skip the .sr-only duplicate.
  const imgEl = element.querySelector('.sbc-half-image-copy-kr__image img:not(.sr-only), .sbc-half-image-copy-kr__image img, img:not(.sr-only), img');
  let image = null;
  if (imgEl) {
    const src = imgEl.getAttribute('src') || imgEl.getAttribute('data-src');
    if (src && !src.startsWith('data:')) {
      image = document.createElement('img');
      image.src = src;
      const altSource = element.querySelector('.sbc-half-image-copy-kr__image img[alt]');
      const alt = imgEl.getAttribute('alt') || (altSource && altSource.getAttribute('alt'));
      if (alt) image.alt = alt;
    }
  }

  // Text cell content.
  const textCell = [];

  const eyebrow = element.querySelector('.sbc-half-image-copy-kr__eyebrow, [class*="__eyebrow"]');
  if (eyebrow && eyebrow.textContent.trim()) {
    const p = document.createElement('p');
    const strong = document.createElement('strong');
    strong.textContent = eyebrow.textContent.trim();
    p.appendChild(strong);
    textCell.push(p);
  }

  const heading = element.querySelector('.sbc-half-image-copy-kr__title, h2, [class*="__title"]');
  if (heading && heading.textContent.trim()) {
    const h = document.createElement('h2');
    h.textContent = heading.textContent.trim();
    textCell.push(h);
  }

  const paragraphs = Array.from(element.querySelectorAll('.sbc-half-image-copy-kr__text p, .sbc-half-image-copy-kr__content > p'));
  paragraphs.forEach((para) => {
    if (para.textContent.trim()) {
      const p = document.createElement('p');
      p.textContent = para.textContent.trim();
      textCell.push(p);
    }
  });

  // CTA buttons: flatten inner <span> into the anchor.
  const ctas = Array.from(element.querySelectorAll('.sbc-half-image-copy-kr__ctas a, a.btn-kr'));
  ctas.forEach((a) => {
    const href = a.getAttribute('href');
    if (!href) return;
    const span = a.querySelector('span');
    const link = document.createElement('a');
    link.href = href;
    link.textContent = (span ? span.textContent : a.textContent).trim();
    textCell.push(link);
  });

  // Empty-block guard.
  if (!image && textCell.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const imageCell = image || '';
  const text = textCell.length ? textCell : '';

  // Determine column order from the layout modifier class.
  const imageLeft = element.classList.contains('sbc-half-image-copy-kr--image-left');
  const row = imageLeft ? [imageCell, text] : [text, imageCell];

  const cells = [row];

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-halfimage', cells });
  element.replaceWith(block);
}
