import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

/**
 * cards-insights: image-background cards with a navy heading label on top and a
 * dark description/CTA overlay that slides in on hover.
 * Source content model per row: [ image cell, body cell (h3 + description p + CTA p>a) ].
 */
export default function decorate(block) {
  const ul = document.createElement('ul');

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    moveInstrumentation(row, li);

    const cells = [...row.children];
    const imageCell = cells.find((c) => c.querySelector('picture'));
    const bodyCell = cells.find((c) => c !== imageCell) || cells[cells.length - 1];

    const heading = bodyCell.querySelector('h1, h2, h3, h4, h5, h6');
    const linkP = [...bodyCell.querySelectorAll('p')].find((p) => p.querySelector('a'));
    const cta = linkP ? linkP.querySelector('a') : null;
    const description = [...bodyCell.querySelectorAll('p')].find((p) => p !== linkP);

    // Whole card is a link (matches source: <a class="card">)
    const card = document.createElement('a');
    card.className = 'cards-insights-card';
    if (cta && cta.href) card.href = cta.href;
    if (cta && cta.target) card.target = cta.target;

    // Navy heading label
    if (heading) {
      const label = document.createElement('div');
      label.className = 'cards-insights-card-label';
      const span = document.createElement('span');
      span.textContent = heading.textContent;
      moveInstrumentation(heading, span);
      label.append(span);
      card.append(label);
    }

    // Image area with hover overlay
    const imageArea = document.createElement('div');
    imageArea.className = 'cards-insights-card-image';
    const picture = imageCell ? imageCell.querySelector('picture') : null;
    if (picture) imageArea.append(picture);

    const content = document.createElement('div');
    content.className = 'cards-insights-card-content';

    if (description) {
      const desc = document.createElement('p');
      desc.className = 'cards-insights-card-description';
      desc.textContent = description.textContent;
      content.append(desc);
    }

    if (cta) {
      const ctaWrap = document.createElement('span');
      ctaWrap.className = 'cards-insights-card-cta';
      const ctaText = document.createElement('span');
      ctaText.className = 'cards-insights-card-cta-text';
      ctaText.textContent = cta.textContent;
      const ctaLine = document.createElement('span');
      ctaLine.className = 'cards-insights-card-cta-line';
      ctaWrap.append(ctaText, ctaLine);
      content.append(ctaWrap);
    }

    imageArea.append(content);
    card.append(imageArea);
    li.append(card);
    ul.append(li);
  });

  // Optimize pictures
  ul.querySelectorAll('picture > img').forEach((img) => {
    const optimizedPic = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    moveInstrumentation(img, optimizedPic.querySelector('img'));
    img.closest('picture').replaceWith(optimizedPic);
  });

  block.textContent = '';
  block.append(ul);
}
