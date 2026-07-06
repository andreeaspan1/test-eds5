/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-insights. Base block: cards.
 * Source: https://kaufmanrossin.com/ (#sbc-kr-family-cards-block_9fe867ec551b0d316b4e866d856711c8)
 * Generated: 2026-07-06
 *
 * Library convention (cards): 2 columns, one row per card.
 *   Row 1: block name
 *   Each card row: cell1 = image; cell2 = title (heading) + description + CTA link.
 * Source: each card is an <a> wrapping a label (title), an image, and a hover
 * content panel (description + CTA text). The card's own href is the CTA target.
 */
export default function parse(element, { document }) {
  const cards = Array.from(element.querySelectorAll('.sbc-kr-family-cards__card, a[class*="card"]'));

  const cells = [];

  cards.forEach((card) => {
    // Cell 1: card image. Prefer the visible image, avoid the .sr-only duplicate.
    const imgEl = card.querySelector('.sbc-kr-family-cards__card__image img:not(.sr-only), .sbc-kr-family-cards__card__image img, img:not(.sr-only), img');
    let image = null;
    if (imgEl) {
      const src = imgEl.getAttribute('src')
        || imgEl.getAttribute('data-src')
        || imgEl.getAttribute('data-lazy-src');
      if (src) {
        image = document.createElement('img');
        image.src = src;
        // Borrow alt text from the sr-only variant if the visible image lacks it.
        const altSource = card.querySelector('.sbc-kr-family-cards__card__image img[alt]');
        const alt = imgEl.getAttribute('alt') || (altSource && altSource.getAttribute('alt'));
        if (alt) image.alt = alt;
      }
    }

    // Cell 2 content.
    const textCell = [];

    // Title comes from the label bar.
    const label = card.querySelector('.sbc-kr-family-cards__card__label, [class*="__label"]');
    if (label && label.textContent.trim()) {
      const heading = document.createElement('h3');
      heading.textContent = label.textContent.trim();
      textCell.push(heading);
    }

    // Description paragraph.
    const description = card.querySelector('.sbc-kr-family-cards__card__description, .sbc-kr-family-cards__card__content p, p');
    if (description && description.textContent.trim()) {
      const p = document.createElement('p');
      p.textContent = description.textContent.trim();
      textCell.push(p);
    }

    // CTA: build a real link using the card's href and the CTA text.
    const href = card.getAttribute('href');
    const ctaTextEl = card.querySelector('.sbc-kr-family-cards__card__cta__text, [class*="__cta__text"], .sbc-kr-family-cards__card__cta');
    const ctaText = ctaTextEl ? ctaTextEl.textContent.trim() : '';
    if (href && ctaText) {
      const cta = document.createElement('a');
      cta.href = href;
      cta.textContent = ctaText;
      textCell.push(cta);
    }

    // Only emit a row if the card produced content.
    if (image || textCell.length) {
      cells.push([image || '', textCell.length ? textCell : '']);
    }
  });

  // Empty-block guard.
  if (cells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-insights', cells });
  element.replaceWith(block);
}
