/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import heroHomepageParser from './parsers/hero-homepage.js';
import cardsInsightsParser from './parsers/cards-insights.js';
import accordionIndustriesParser from './parsers/accordion-industries.js';
import videoBannerParser from './parsers/video-banner.js';
import columnsHalfimageParser from './parsers/columns-halfimage.js';
import columnsQuoteParser from './parsers/columns-quote.js';
import cardsFamilyParser from './parsers/cards-family.js';
import cardsLocationsParser from './parsers/cards-locations.js';
import heroCtaParser from './parsers/hero-cta.js';

// TRANSFORMER IMPORTS
import cleanupTransformer from './transformers/kaufmanrossin-cleanup.js';
import sectionsTransformer from './transformers/kaufmanrossin-sections.js';

// PAGE TEMPLATE CONFIGURATION - Embedded from page-templates.json
const PAGE_TEMPLATE = {
  name: 'homepage',
  description: 'Kaufman Rossin homepage - hero, family cards, industries accordion, video banner, half-image copy sections, quote callout, locations grid, and full-width CTA.',
  urls: [
    'https://kaufmanrossin.com/',
  ],
  blocks: [
    { name: 'hero-homepage', instances: ['.sbc-hero-homepage-kr'] },
    { name: 'cards-insights', instances: ['#sbc-kr-family-cards-block_9fe867ec551b0d316b4e866d856711c8'] },
    { name: 'accordion-industries', instances: ['.sbc-industries-accordion-kr'] },
    { name: 'video-banner', instances: ['.sbc-video-banner-kr'] },
    { name: 'columns-halfimage', instances: ['.sbc-half-image-copy-kr'] },
    { name: 'columns-quote', instances: ['.sbc-content-callout-quote'] },
    { name: 'cards-family', instances: ['#sbc-kr-family-cards-block_fb043f0b1498e890dfb1c74c9e663634'] },
    { name: 'cards-locations', instances: ['.sbc-locations-grid-kr'] },
    { name: 'hero-cta', instances: ['.sbc-cta-fullwidth-kr'] },
  ],
  sections: [
    { id: 'rc3', name: 'section-hero', selector: ['.sbc-hero-homepage-kr'], style: null, blocks: ['hero-homepage'], defaultContent: [] },
    { id: 'rc4', name: 'section-insights-cards', selector: ['#sbc-kr-family-cards-block_9fe867ec551b0d316b4e866d856711c8'], style: null, blocks: ['cards-insights'], defaultContent: [] },
    { id: 'rc5', name: 'section-industries', selector: ['.sbc-industries-accordion-kr'], style: null, blocks: ['accordion-industries'], defaultContent: ['.sbc-industries-accordion-kr__title'] },
    { id: 'rc6', name: 'section-video-banner', selector: ['.sbc-video-banner-kr'], style: null, blocks: ['video-banner'], defaultContent: [] },
    { id: 'rc7', name: 'section-solutions', selector: ['#sbc-half-image-copy-kr-block_1cae70abecd3182dbe13054a48d5df2e'], style: null, blocks: ['columns-halfimage'], defaultContent: [] },
    { id: 'rc8', name: 'section-legacy', selector: ['#sbc-half-image-copy-kr-block_9c9f5ff64294364bf6c79f9a33937f2a'], style: null, blocks: ['columns-halfimage'], defaultContent: [] },
    { id: 'rc9', name: 'section-quote', selector: ['.sbc-content-callout-quote'], style: null, blocks: ['columns-quote'], defaultContent: [] },
    { id: 'rc10', name: 'section-family-cards', selector: ['#sbc-kr-family-cards-block_fb043f0b1498e890dfb1c74c9e663634'], style: null, blocks: ['cards-family'], defaultContent: [] },
    { id: 'rc11', name: 'section-locations', selector: ['.sbc-locations-grid-kr'], style: null, blocks: ['cards-locations'], defaultContent: ['.sbc-locations-grid-kr__title'] },
    { id: 'rc12', name: 'section-cta', selector: ['.sbc-cta-fullwidth-kr'], style: null, blocks: ['hero-cta'], defaultContent: [] },
  ],
};

// PARSER REGISTRY
const parsers = {
  'hero-homepage': heroHomepageParser,
  'cards-insights': cardsInsightsParser,
  'accordion-industries': accordionIndustriesParser,
  'video-banner': videoBannerParser,
  'columns-halfimage': columnsHalfimageParser,
  'columns-quote': columnsQuoteParser,
  'cards-family': cardsFamilyParser,
  'cards-locations': cardsLocationsParser,
  'hero-cta': heroCtaParser,
};

// TRANSFORMER REGISTRY - section transformer runs after cleanup (afterTransform)
const transformers = [
  cleanupTransformer,
  ...(PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [sectionsTransformer] : []),
];

/**
 * Execute all page transformers for a specific hook
 */
function executeTransformers(hookName, element, payload) {
  const enhancedPayload = { ...payload, template: PAGE_TEMPLATE };
  transformers.forEach((transformerFn) => {
    try {
      transformerFn.call(null, hookName, element, enhancedPayload);
    } catch (e) {
      console.error(`Transformer failed at ${hookName}:`, e);
    }
  });
}

/**
 * Find all blocks on the page based on the embedded template configuration
 */
function findBlocksOnPage(document, template) {
  const pageBlocks = [];
  template.blocks.forEach((blockDef) => {
    blockDef.instances.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      if (elements.length === 0) {
        console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
      }
      elements.forEach((element) => {
        pageBlocks.push({
          name: blockDef.name,
          selector,
          element,
          section: blockDef.section || null,
        });
      });
    });
  });
  console.log(`Found ${pageBlocks.length} block instances on page`);
  return pageBlocks;
}

// EXPORT DEFAULT CONFIGURATION
export default {
  transform: (payload) => {
    const { document, url, params } = payload;

    const main = document.body;

    // 1. beforeTransform (initial cleanup)
    executeTransformers('beforeTransform', main, payload);

    // 2. Find blocks on page
    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    // 3. Parse each block using registered parsers
    pageBlocks.forEach((block) => {
      if (!block.element.parentNode) return; // Already replaced by earlier parser
      const parser = parsers[block.name];
      if (parser) {
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      } else {
        console.warn(`No parser found for block: ${block.name}`);
      }
    });

    // 4. afterTransform (final cleanup + section breaks/metadata)
    executeTransformers('afterTransform', main, payload);

    // 5. WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // 6. Sanitized path. The homepage pathname is "/", which becomes an empty
    // string after stripping the trailing slash; fall back to "/index" so the
    // importer never resolves an empty (relative) path.
    const rawPath = new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, '');
    const path = WebImporter.FileUtils.sanitizePath(rawPath || '/index');

    return [{
      element: main,
      path,
      report: {
        title: document.title,
        template: PAGE_TEMPLATE.name,
        blocks: pageBlocks.map((b) => b.name),
      },
    }];
  },
};
