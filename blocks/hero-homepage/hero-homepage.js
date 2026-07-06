/**
 * Home page hero: full-bleed photo with navy gradient overlay, centered
 * white heading/copy, two CTA buttons, and a navy "RECOGNIZED FOR EXCELLENCE"
 * credentials strip below the hero content.
 *
 * Authored structure:
 *   row 1: [ picture ]                              -> background image
 *   row 2: [ h1, p (copy), p>a, p>a,
 *            p "RECOGNIZED FOR EXCELLENCE",
 *            p (badge) x4 ]
 *
 * This decorate() lifts the label + badge paragraphs out of the centered
 * content column and rebuilds them as a full-width credentials strip.
 * @param {Element} block
 */
export default function decorate(block) {
  const rows = [...block.children];
  const contentCell = rows[1]?.querySelector(':scope > div');
  if (!contentCell) return;

  // Group the CTA button paragraphs into a single centered flex row.
  const buttonContainers = [...contentCell.querySelectorAll(':scope > .button-container')];
  if (buttonContainers.length) {
    const buttons = document.createElement('div');
    buttons.className = 'hero-homepage-buttons';
    contentCell.insertBefore(buttons, buttonContainers[0]);
    buttonContainers.forEach((bc) => buttons.append(bc));
  }

  const paragraphs = [...contentCell.querySelectorAll(':scope > p')];

  // Find the "RECOGNIZED FOR EXCELLENCE" label paragraph.
  const labelIndex = paragraphs.findIndex((p) => {
    const t = p.textContent.trim().toUpperCase();
    return t.startsWith('RECOGNIZED FOR EXCELLENCE') && !p.querySelector('a');
  });

  if (labelIndex === -1) return;

  const labelText = paragraphs[labelIndex].textContent.trim();
  const badgeParagraphs = paragraphs
    .slice(labelIndex + 1)
    .filter((p) => !p.querySelector('a'));

  const credentials = document.createElement('div');
  credentials.className = 'hero-homepage-credentials';

  const inner = document.createElement('div');
  inner.className = 'hero-homepage-credentials-inner';

  const label = document.createElement('span');
  label.className = 'hero-homepage-credentials-label';
  label.textContent = labelText;
  inner.append(label);

  const items = document.createElement('div');
  items.className = 'hero-homepage-credentials-items';
  badgeParagraphs.forEach((p) => {
    const badge = document.createElement('span');
    badge.textContent = p.textContent.trim();
    items.append(badge);
  });
  inner.append(items);
  credentials.append(inner);

  // remove the label + badge paragraphs from the content column
  paragraphs[labelIndex].remove();
  badgeParagraphs.forEach((p) => p.remove());

  // append the credentials strip after the hero content row
  block.append(credentials);
}
