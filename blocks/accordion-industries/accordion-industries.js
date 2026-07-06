/*
 * Accordion Industries Block ("Featured Industries")
 * Desktop: left column of expandable industry titles (single-open accordion),
 *          right column shows the active industry's image + CTA (swaps on select).
 * Mobile:  single column; the active item's image + CTA appear inline in its body.
 *
 * Authored structure (each row): [ title cell ] [ content cell: picture + description + link ]
 */

export default function decorate(block) {
  const rows = [...block.children];

  // Optional block title (first row may be a single-cell heading). Here the
  // content model has no title row, so we inject the section title.
  const title = document.createElement('h2');
  title.className = 'accordion-industries-title';
  title.textContent = 'Featured Industries';

  const wrapper = document.createElement('div');
  wrapper.className = 'accordion-industries-wrap';

  const leftCol = document.createElement('div');
  leftCol.className = 'accordion-industries-left';

  const rightCol = document.createElement('div');
  rightCol.className = 'accordion-industries-right';

  const items = [];

  rows.forEach((row, index) => {
    const titleCell = row.children[0];
    const contentCell = row.children[1];

    const headingEl = titleCell.querySelector('h1, h2, h3, h4, h5, h6');
    const titleText = (headingEl ? headingEl.textContent : titleCell.textContent).trim();

    const picture = contentCell.querySelector('picture');
    const link = contentCell.querySelector('a');
    // description = paragraphs that are not the image wrapper and not the link
    const descParas = [...contentCell.querySelectorAll(':scope > p')].filter(
      (p) => !p.querySelector('picture') && !p.querySelector('a'),
    );

    // --- Left column accordion item ---
    const item = document.createElement('div');
    item.className = 'accordion-industries-item';

    const header = document.createElement('button');
    header.type = 'button';
    header.className = 'accordion-industries-header';
    header.setAttribute('aria-expanded', index === 0 ? 'true' : 'false');
    header.innerHTML = `<span class="accordion-industries-item-title">${titleText}</span><span class="accordion-industries-icon" aria-hidden="true"></span>`;

    const body = document.createElement('div');
    body.className = 'accordion-industries-body';
    descParas.forEach((p) => body.append(p.cloneNode(true)));

    // Mobile-only inline panel (image + CTA) inside the accordion body
    const mobilePanel = document.createElement('div');
    mobilePanel.className = 'accordion-industries-panel-mobile';
    if (picture) {
      const imgWrap = document.createElement('div');
      imgWrap.className = 'accordion-industries-panel-img';
      imgWrap.append(picture.cloneNode(true));
      mobilePanel.append(imgWrap);
    }
    if (link) {
      const ctaWrap = document.createElement('div');
      ctaWrap.className = 'accordion-industries-panel-cta';
      const cta = link.cloneNode(true);
      cta.className = 'accordion-industries-cta';
      ctaWrap.append(cta);
      mobilePanel.append(ctaWrap);
    }
    body.append(mobilePanel);

    const borderLine = document.createElement('div');
    borderLine.className = 'accordion-industries-border';

    item.append(header, body, borderLine);
    leftCol.append(item);

    // --- Right column panel (desktop image swap) ---
    const panel = document.createElement('div');
    panel.className = 'accordion-industries-panel';
    if (picture) {
      const imgWrap = document.createElement('div');
      imgWrap.className = 'accordion-industries-panel-img';
      imgWrap.append(picture.cloneNode(true));
      panel.append(imgWrap);
    }
    if (link) {
      const ctaWrap = document.createElement('div');
      ctaWrap.className = 'accordion-industries-panel-cta';
      const cta = link.cloneNode(true);
      cta.className = 'accordion-industries-cta';
      ctaWrap.append(cta);
      panel.append(ctaWrap);
    }
    rightCol.append(panel);

    items.push({
      item,
      header,
      body,
      panel,
    });

    header.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-active');
      if (isOpen) return; // one always open; clicking the open one is a no-op
      items.forEach((it) => {
        const active = it === items[index];
        it.item.classList.toggle('is-active', active);
        it.header.setAttribute('aria-expanded', active ? 'true' : 'false');
        it.panel.classList.toggle('is-active', active);
      });
    });
  });

  // Activate the first item by default
  if (items.length) {
    items[0].item.classList.add('is-active');
    items[0].panel.classList.add('is-active');
  }

  wrapper.append(leftCol, rightCol);
  block.textContent = '';
  block.append(title, wrapper);
}
