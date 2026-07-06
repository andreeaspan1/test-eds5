/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-family. Base block: cards.
 * Source: https://kaufmanrossin.com/ (#sbc-kr-family-cards-block_fb043f0b1498e890dfb1c74c9e663634)
 * Generated: 2026-07-06
 *
 * Library convention (cards): 2 columns, one row per card.
 *   Row 1: block name
 *   Each card row: cell1 = image; cell2 = title (heading) + description + CTA.
 * Structure note: 2 cards. Each card is an <a> wrapping a label (title), an
 * image, and a hover content panel (description + CTA text). The card's own
 * href is the CTA target.
 */
export default function parse(element, { document }) {
  const cards = Array.from(element.querySelectorAll('.sbc-kr-family-cards__card, a[class*="card"]'));

  const cells = [];

  cards.forEach((card) => {
    // Cell 1: card image (prefer the visible image, skip the .sr-only duplicate).
    const imgEl = card.querySelector('.sbc-kr-family-cards__card__image img:not(.sr-only), .sbc-kr-family-cards__card__image img, img:not(.sr-only), img');
    let image = null;
    if (imgEl) {
      const src = imgEl.getAttribute('src') || imgEl.getAttribute('data-src') || imgEl.getAttribute('data-lazy-src');
      if (src && !src.startsWith('data:')) {
        image = document.createElement('img');
        image.src = src;
        const altSource = card.querySelector('.sbc-kr-family-cards__card__image img[alt]');
        const alt = imgEl.getAttribute('alt') || (altSource && altSource.getAttribute('alt'));
        if (alt) image.alt = alt;
      }
    }

    // Cell 2 content.
    const textCell = [];

    // Title from the label bar.
    const label = card.querySelector('.sbc-kr-family-cards__card__label, [class*="__label"]');
    if (label && label.textContent.trim()) {
      const heading = document.createElement('h3');
      heading.textContent = label.textContent.trim();
      textCell.push(heading);
    }

    // Description.
    const description = card.querySelector('.sbc-kr-family-cards__card__description, .sbc-kr-family-cards__card__content p, p');
    if (description && description.textContent.trim()) {
      const p = document.createElement('p');
      p.textContent = description.textContent.trim();
      textCell.push(p);
    }

    // CTA: real link from the card href + CTA text.
    const href = card.getAttribute('href');
    const ctaTextEl = card.querySelector('.sbc-kr-family-cards__card__cta__text, [class*="__cta__text"], .sbc-kr-family-cards__card__cta');
    const ctaText = ctaTextEl ? ctaTextEl.textContent.trim() : '';
    if (href && ctaText) {
      const cta = document.createElement('a');
      cta.href = href;
      cta.textContent = ctaText;
      textCell.push(cta);
    }

    if (image || textCell.length) {
      cells.push([image || '', textCell.length ? textCell : '']);
    }
  });

  // Empty-block guard.
  if (cells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-family', cells });
  element.replaceWith(block);
}
