/* eslint-disable */
/* global WebImporter */
/**
 * Parser for accordion-industries. Base block: accordion.
 * Source: https://kaufmanrossin.com/ (.sbc-industries-accordion-kr)
 * Generated: 2026-07-06
 *
 * Library convention (accordion): 2 columns, one row per item.
 *   Row 1: block name
 *   Each item row: cell1 = title; cell2 = content panel.
 * Source: left column has 6 .kr-accordion-item (title + description +
 * .kr-panel-mobile with image and CTA). Right column mirrors each item as a
 * .kr-panel (image + CTA). The mobile and desktop CTAs are duplicates (same
 * href), so a single deduped CTA is emitted per row.
 */
export default function parse(element, { document }) {
  const items = Array.from(element.querySelectorAll('.kr-accordion-item'));
  // Right-column desktop panels (one per industry, image + CTA), matched by index.
  const panels = Array.from(element.querySelectorAll('.sbc-industries-accordion-kr__right-col .kr-panel, .kr-panel:not(.kr-panel-mobile)'));

  const normalizeImg = (imgEl) => {
    if (!imgEl) return null;
    const src = imgEl.getAttribute('src') || imgEl.getAttribute('data-src') || imgEl.getAttribute('data-lazy-src');
    if (!src || src.startsWith('data:')) return null;
    const img = document.createElement('img');
    img.src = src;
    if (imgEl.getAttribute('alt')) img.alt = imgEl.getAttribute('alt');
    return img;
  };

  const buildCta = (anchor) => {
    if (!anchor) return null;
    const href = anchor.getAttribute('href');
    if (!href) return null;
    const span = anchor.querySelector('span');
    const text = (span ? span.textContent : anchor.textContent).trim();
    if (!text) return null;
    const cta = document.createElement('a');
    cta.href = href;
    cta.textContent = text;
    return cta;
  };

  const cells = [];

  items.forEach((item, index) => {
    // Cell 1: industry title.
    const titleEl = item.querySelector('.kr-accordion-title, .kr-accordion-header span');
    let titleCell = '';
    if (titleEl && titleEl.textContent.trim()) {
      const heading = document.createElement('h3');
      heading.textContent = titleEl.textContent.trim();
      titleCell = heading;
    }

    // Cell 2: image + description + CTA.
    const contentCell = [];

    // Image: prefer the desktop right-col panel image; fall back to mobile panel.
    const panel = panels[index];
    const image = normalizeImg(
      (panel && panel.querySelector('img'))
      || item.querySelector('.kr-panel-mobile img'),
    );
    if (image) contentCell.push(image);

    // Description paragraph (in the accordion body, outside the mobile panel).
    const descEl = Array.from(item.querySelectorAll('.kr-accordion-body p'))
      .find((p) => p.textContent.trim());
    if (descEl) {
      const p = document.createElement('p');
      p.textContent = descEl.textContent.trim();
      contentCell.push(p);
    }

    // CTA: dedupe mobile/desktop by href, emit unique links only.
    const anchors = [
      panel && panel.querySelector('a'),
      item.querySelector('.kr-panel-mobile a'),
    ];
    const seen = new Set();
    anchors.forEach((a) => {
      const cta = buildCta(a);
      if (cta && !seen.has(cta.getAttribute('href'))) {
        seen.add(cta.getAttribute('href'));
        contentCell.push(cta);
      }
    });

    if (titleCell || contentCell.length) {
      cells.push([titleCell, contentCell.length ? contentCell : '']);
    }
  });

  // Empty-block guard.
  if (cells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-industries', cells });
  element.replaceWith(block);
}
