/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: Kaufman Rossin section breaks + section metadata.
 *
 * Derives section boundaries from payload.template.sections (page-templates.json).
 * Each homepage block lives inside its own top-level <section class="sbc-kaufman-block ...">
 * under #main-content (verified in migration-work/cleaned.html). For every section:
 *   - inserts an <hr> before it (except the first) to create an EDS section break
 *   - appends a "Section Metadata" block when the template provides a style
 *
 * Sections are processed in reverse order so DOM insertions don't shift the
 * positions of sections not yet handled.
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

/**
 * Resolve a template section to its top-level block <section> element.
 * Section selectors may be class-based (the BEM prefix also appears on child
 * nodes), so match the element then climb to the nearest ancestor <section>.
 */
function resolveSectionElement(element, selectors) {
  for (const selector of selectors) {
    const match = element.querySelector(selector);
    if (match) {
      return match.closest('section') || match;
    }
  }
  return null;
}

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.afterTransform) {
    const template = payload && payload.template;
    const sections = template && template.sections;
    if (!Array.isArray(sections) || sections.length < 2) {
      return;
    }

    const document = element.ownerDocument;

    // Process in reverse so earlier insertions don't move later sections.
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      const selectors = Array.isArray(section.selector)
        ? section.selector
        : [section.selector];
      const sectionEl = resolveSectionElement(element, selectors);
      if (!sectionEl) {
        continue;
      }

      // Section Metadata block (only when the template defines a style).
      if (section.style) {
        const metadataBlock = WebImporter.Blocks.createBlock(document, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        sectionEl.after(metadataBlock);
      }

      // Section break before every section except the first, avoiding duplicates.
      if (i > 0) {
        const prev = sectionEl.previousElementSibling;
        if (!prev || prev.tagName !== 'HR') {
          const hr = document.createElement('hr');
          sectionEl.before(hr);
        }
      }
    }
  }
}
