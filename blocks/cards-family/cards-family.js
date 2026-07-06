import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * cards-family: image-background cards with a navy heading label on top and a
 * description/CTA panel that is always visible on mobile and slides in on hover
 * on desktop.
 * Source content model per row: [ image cell, body cell (h3 + description p + CTA p>a) ].
 */
export default function decorate(block) {
  const ul = document.createElement('ul');

  [...block.children].forEach((row) => {
    const li = document.createElement('li');

    const cells = [...row.children];
    const imageCell = cells.find((c) => c.querySelector('picture'));
    const bodyCell = cells.find((c) => c !== imageCell) || cells[cells.length - 1];

    const heading = bodyCell.querySelector('h1, h2, h3, h4, h5, h6');
    const linkP = [...bodyCell.querySelectorAll('p')].find((p) => p.querySelector('a'));
    const cta = linkP ? linkP.querySelector('a') : null;
    const description = [...bodyCell.querySelectorAll('p')].find((p) => p !== linkP);

    // Whole card is a link (matches source: <a class="card">)
    const card = document.createElement('a');
    card.className = 'cards-family-card';
    if (cta && cta.href) card.href = cta.href;
    if (cta && cta.target) card.target = cta.target;

    // Navy heading label
    if (heading) {
      const label = document.createElement('div');
      label.className = 'cards-family-card-label';
      const span = document.createElement('span');
      span.textContent = heading.textContent;
      label.append(span);
      card.append(label);
    }

    // Image area with description/CTA panel
    const imageArea = document.createElement('div');
    imageArea.className = 'cards-family-card-image';
    const picture = imageCell ? imageCell.querySelector('picture') : null;
    if (picture) imageArea.append(picture);

    const content = document.createElement('div');
    content.className = 'cards-family-card-content';

    if (description) {
      const desc = document.createElement('p');
      desc.className = 'cards-family-card-description';
      desc.textContent = description.textContent;
      content.append(desc);
    }

    if (cta) {
      const ctaWrap = document.createElement('span');
      ctaWrap.className = 'cards-family-card-cta';
      const ctaText = document.createElement('span');
      ctaText.className = 'cards-family-card-cta-text';
      ctaText.textContent = cta.textContent.trim();
      const ctaLine = document.createElement('span');
      ctaLine.className = 'cards-family-card-cta-line';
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
    img.closest('picture').replaceWith(optimizedPic);
  });

  block.textContent = '';
  block.append(ul);
}
