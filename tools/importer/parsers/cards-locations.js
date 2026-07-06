/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-locations. Base block: cards.
 * Source: https://kaufmanrossin.com/ (.sbc-locations-grid-kr)
 * Generated: 2026-07-06
 *
 * Library convention (cards): 2 columns, one row per card.
 *   Row 1: block name
 *   Each card row: cell1 = image; cell2 = city-name link (heading).
 * Structure note: 5 location cards, each a link wrapping a city image and the
 * city name.
 */
export default function parse(element, { document }) {
  const items = Array.from(element.querySelectorAll('.sbc-locations-grid-kr__item, [class*="__item"]:has(> a)'));
  // Fallback if :has is unsupported or matches nothing: use the item links.
  const links = items.length
    ? items.map((i) => i.querySelector('a') || i)
    : Array.from(element.querySelectorAll('.sbc-locations-grid-kr__item__link, a[class*="__item__link"]'));

  const cells = [];

  links.forEach((link) => {
    // Cell 1: city image. Scraped source uses an <img>; the live page sets an
    // inline background-image on .sbc-locations-grid-kr__item__image.
    let imgSrc = null;
    const imgEl = link.querySelector('.sbc-locations-grid-kr__item__image img, img:not(.sr-only), img');
    if (imgEl) {
      const src = imgEl.getAttribute('src') || imgEl.getAttribute('data-src');
      if (src && !src.startsWith('data:')) imgSrc = src;
    }
    if (!imgSrc) {
      const imageDiv = link.querySelector('.sbc-locations-grid-kr__item__image, [class*="__item__image"]');
      if (imageDiv) {
        const inlineBg = imageDiv.getAttribute('style') || '';
        const m = inlineBg.match(/background-image\s*:\s*url\((['"]?)(.*?)\1\)/i);
        if (m) imgSrc = m[2];
      }
    }
    let image = null;
    if (imgSrc) {
      image = document.createElement('img');
      image.src = imgSrc;
    }

    // Cell 2: city name as a link (using the item's href).
    const nameEl = link.querySelector('.sbc-locations-grid-kr__item__name, [class*="__item__name"], span');
    const href = link.getAttribute('href') || (link.querySelector('a') && link.querySelector('a').getAttribute('href'));
    let nameCell = '';
    if (nameEl && nameEl.textContent.trim()) {
      if (href) {
        const a = document.createElement('a');
        a.href = href;
        a.textContent = nameEl.textContent.trim();
        nameCell = a;
      } else {
        const heading = document.createElement('h3');
        heading.textContent = nameEl.textContent.trim();
        nameCell = heading;
      }
    }

    if (image || nameCell) {
      cells.push([image || '', nameCell]);
    }
  });

  // Empty-block guard.
  if (cells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-locations', cells });
  element.replaceWith(block);
}
