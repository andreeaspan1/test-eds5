/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/hero-homepage.js
  function parse(element, { document }) {
    const heroEl = element.querySelector(".sbc-hero-homepage-kr__hero");
    let bgSrc = null;
    const rawImage = element.querySelector(".sbc-hero-homepage-kr__hero > img, .sbc-hero-homepage-kr__hero img, img");
    if (rawImage) {
      bgSrc = rawImage.getAttribute("src") || rawImage.getAttribute("data-src") || rawImage.getAttribute("data-lazy-src") || rawImage.getAttribute("data-original");
    }
    if (!bgSrc && heroEl) {
      const inlineBg = heroEl.getAttribute("style") || "";
      const m = inlineBg.match(/background-image\s*:\s*url\((['"]?)(.*?)\1\)/i);
      if (m) bgSrc = m[2];
    }
    if (!bgSrc) {
      const styleText = Array.from(
        (element.ownerDocument || document).querySelectorAll("style")
      ).map((s) => s.textContent).join("\n");
      const rule = styleText.match(/\.sbc-hero-homepage-kr__hero\s*\{[^}]*?background-image\s*:\s*url\((['"]?)(.*?)\1\)/i) || styleText.match(/background-image\s*:\s*url\((['"]?)([^)]*(?:lifestylle|hero)[^)]*)\1\)/i);
      if (rule) bgSrc = rule[2];
    }
    let bgImage = null;
    if (bgSrc) {
      bgImage = document.createElement("img");
      bgImage.src = bgSrc;
      if (rawImage && rawImage.getAttribute("alt")) bgImage.alt = rawImage.getAttribute("alt");
    }
    const heading = element.querySelector("h1.sbc-hero-homepage-kr__title, h1, .sbc-hero-homepage-kr__title");
    const description = element.querySelector("p.sbc-hero-homepage-kr__description, .sbc-hero-homepage-kr__content p, p");
    const ctaLinks = Array.from(
      element.querySelectorAll(".sbc-hero-homepage-kr__buttons a, a.btn-kr")
    ).map((a) => {
      const link = document.createElement("a");
      if (a.href) link.href = a.getAttribute("href");
      const span = a.querySelector("span");
      link.textContent = (span ? span.textContent : a.textContent).trim();
      return link;
    });
    const credentials = element.querySelector(".sbc-hero-homepage-kr__credentials");
    if (!heading && !description && ctaLinks.length === 0 && !bgImage) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    if (bgImage) {
      cells.push([bgImage]);
    }
    const contentCell = [];
    if (heading) contentCell.push(heading);
    if (description) contentCell.push(description);
    contentCell.push(...ctaLinks);
    if (credentials) contentCell.push(credentials);
    cells.push([contentCell]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-homepage", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-insights.js
  function parse2(element, { document }) {
    const cards = Array.from(element.querySelectorAll('.sbc-kr-family-cards__card, a[class*="card"]'));
    const cells = [];
    cards.forEach((card) => {
      const imgEl = card.querySelector(".sbc-kr-family-cards__card__image img:not(.sr-only), .sbc-kr-family-cards__card__image img, img:not(.sr-only), img");
      let image = null;
      if (imgEl) {
        const src = imgEl.getAttribute("src") || imgEl.getAttribute("data-src") || imgEl.getAttribute("data-lazy-src");
        if (src) {
          image = document.createElement("img");
          image.src = src;
          const altSource = card.querySelector(".sbc-kr-family-cards__card__image img[alt]");
          const alt = imgEl.getAttribute("alt") || altSource && altSource.getAttribute("alt");
          if (alt) image.alt = alt;
        }
      }
      const textCell = [];
      const label = card.querySelector('.sbc-kr-family-cards__card__label, [class*="__label"]');
      if (label && label.textContent.trim()) {
        const heading = document.createElement("h3");
        heading.textContent = label.textContent.trim();
        textCell.push(heading);
      }
      const description = card.querySelector(".sbc-kr-family-cards__card__description, .sbc-kr-family-cards__card__content p, p");
      if (description && description.textContent.trim()) {
        const p = document.createElement("p");
        p.textContent = description.textContent.trim();
        textCell.push(p);
      }
      const href = card.getAttribute("href");
      const ctaTextEl = card.querySelector('.sbc-kr-family-cards__card__cta__text, [class*="__cta__text"], .sbc-kr-family-cards__card__cta');
      const ctaText = ctaTextEl ? ctaTextEl.textContent.trim() : "";
      if (href && ctaText) {
        const cta = document.createElement("a");
        cta.href = href;
        cta.textContent = ctaText;
        textCell.push(cta);
      }
      if (image || textCell.length) {
        cells.push([image || "", textCell.length ? textCell : ""]);
      }
    });
    if (cells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-insights", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-industries.js
  function parse3(element, { document }) {
    const items = Array.from(element.querySelectorAll(".kr-accordion-item"));
    const panels = Array.from(element.querySelectorAll(".sbc-industries-accordion-kr__right-col .kr-panel, .kr-panel:not(.kr-panel-mobile)"));
    const normalizeImg = (imgEl) => {
      if (!imgEl) return null;
      const src = imgEl.getAttribute("src") || imgEl.getAttribute("data-src") || imgEl.getAttribute("data-lazy-src");
      if (!src || src.startsWith("data:")) return null;
      const img = document.createElement("img");
      img.src = src;
      if (imgEl.getAttribute("alt")) img.alt = imgEl.getAttribute("alt");
      return img;
    };
    const buildCta = (anchor) => {
      if (!anchor) return null;
      const href = anchor.getAttribute("href");
      if (!href) return null;
      const span = anchor.querySelector("span");
      const text = (span ? span.textContent : anchor.textContent).trim();
      if (!text) return null;
      const cta = document.createElement("a");
      cta.href = href;
      cta.textContent = text;
      return cta;
    };
    const cells = [];
    items.forEach((item, index) => {
      const titleEl = item.querySelector(".kr-accordion-title, .kr-accordion-header span");
      let titleCell = "";
      if (titleEl && titleEl.textContent.trim()) {
        const heading = document.createElement("h3");
        heading.textContent = titleEl.textContent.trim();
        titleCell = heading;
      }
      const contentCell = [];
      const panel = panels[index];
      const image = normalizeImg(
        panel && panel.querySelector("img") || item.querySelector(".kr-panel-mobile img")
      );
      if (image) contentCell.push(image);
      const descEl = Array.from(item.querySelectorAll(".kr-accordion-body p")).find((p) => p.textContent.trim());
      if (descEl) {
        const p = document.createElement("p");
        p.textContent = descEl.textContent.trim();
        contentCell.push(p);
      }
      const anchors = [
        panel && panel.querySelector("a"),
        item.querySelector(".kr-panel-mobile a")
      ];
      const seen = /* @__PURE__ */ new Set();
      anchors.forEach((a) => {
        const cta = buildCta(a);
        if (cta && !seen.has(cta.getAttribute("href"))) {
          seen.add(cta.getAttribute("href"));
          contentCell.push(cta);
        }
      });
      if (titleCell || contentCell.length) {
        cells.push([titleCell, contentCell.length ? contentCell : ""]);
      }
    });
    if (cells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "accordion-industries", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/video-banner.js
  function parse4(element, { document }) {
    const contentCell = [];
    const playBtn = element.querySelector("[data-video-url], .sbc-video-banner-kr__play-btn");
    const anchorEl = element.querySelector('a[href$=".mp4"], a[href*="youtube"], a[href*="vimeo"], a[data-lity]');
    const videoUrl = playBtn && (playBtn.getAttribute("data-video-url") || playBtn.getAttribute("data-video")) || anchorEl && (anchorEl.getAttribute("href") || anchorEl.getAttribute("data-video")) || element.querySelector("[data-video-src]") && element.querySelector("[data-video-src]").getAttribute("data-video-src");
    if (videoUrl) {
      const link = document.createElement("a");
      link.href = videoUrl;
      link.textContent = videoUrl;
      contentCell.push(link);
    }
    const bgEl = element.querySelector(".sbc-video-banner-kr__background");
    let posterSrc = null;
    const bgImgEl = element.querySelector(".sbc-video-banner-kr__background > img, .sbc-video-banner-kr__background img");
    if (bgImgEl) {
      const src = bgImgEl.getAttribute("src") || bgImgEl.getAttribute("data-src");
      if (src && !src.startsWith("data:")) posterSrc = src;
    }
    if (!posterSrc && bgEl) {
      const inlineBg = bgEl.getAttribute("style") || "";
      const m = inlineBg.match(/background-image\s*:\s*url\((['"]?)(.*?)\1\)/i);
      if (m) posterSrc = m[2];
    }
    if (posterSrc) {
      const poster = document.createElement("img");
      poster.src = posterSrc;
      contentCell.push(poster);
    }
    const heading = element.querySelector('.sbc-video-banner-kr__title, h2, [class*="__title"]');
    if (heading && heading.textContent.trim()) {
      const h = document.createElement("h2");
      h.textContent = heading.textContent.trim();
      contentCell.push(h);
    }
    const description = element.querySelector(".sbc-video-banner-kr__description, .sbc-video-banner-kr__card p, p");
    if (description && description.textContent.trim()) {
      const p = document.createElement("p");
      p.textContent = description.textContent.trim();
      contentCell.push(p);
    }
    if (contentCell.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [[contentCell]];
    const block = WebImporter.Blocks.createBlock(document, { name: "video-banner", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-halfimage.js
  function parse5(element, { document }) {
    const imgEl = element.querySelector(".sbc-half-image-copy-kr__image img:not(.sr-only), .sbc-half-image-copy-kr__image img, img:not(.sr-only), img");
    let image = null;
    if (imgEl) {
      const src = imgEl.getAttribute("src") || imgEl.getAttribute("data-src");
      if (src && !src.startsWith("data:")) {
        image = document.createElement("img");
        image.src = src;
        const altSource = element.querySelector(".sbc-half-image-copy-kr__image img[alt]");
        const alt = imgEl.getAttribute("alt") || altSource && altSource.getAttribute("alt");
        if (alt) image.alt = alt;
      }
    }
    const textCell = [];
    const eyebrow = element.querySelector('.sbc-half-image-copy-kr__eyebrow, [class*="__eyebrow"]');
    if (eyebrow && eyebrow.textContent.trim()) {
      const p = document.createElement("p");
      const strong = document.createElement("strong");
      strong.textContent = eyebrow.textContent.trim();
      p.appendChild(strong);
      textCell.push(p);
    }
    const heading = element.querySelector('.sbc-half-image-copy-kr__title, h2, [class*="__title"]');
    if (heading && heading.textContent.trim()) {
      const h = document.createElement("h2");
      h.textContent = heading.textContent.trim();
      textCell.push(h);
    }
    const paragraphs = Array.from(element.querySelectorAll(".sbc-half-image-copy-kr__text p, .sbc-half-image-copy-kr__content > p"));
    paragraphs.forEach((para) => {
      if (para.textContent.trim()) {
        const p = document.createElement("p");
        p.textContent = para.textContent.trim();
        textCell.push(p);
      }
    });
    const ctas = Array.from(element.querySelectorAll(".sbc-half-image-copy-kr__ctas a, a.btn-kr"));
    ctas.forEach((a) => {
      const href = a.getAttribute("href");
      if (!href) return;
      const span = a.querySelector("span");
      const link = document.createElement("a");
      link.href = href;
      link.textContent = (span ? span.textContent : a.textContent).trim();
      textCell.push(link);
    });
    if (!image && textCell.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const imageCell = image || "";
    const text = textCell.length ? textCell : "";
    const imageLeft = element.classList.contains("sbc-half-image-copy-kr--image-left");
    const row = imageLeft ? [imageCell, text] : [text, imageCell];
    const cells = [row];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-halfimage", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-quote.js
  function parse6(element, { document }) {
    const contentCell = [];
    const quote = element.querySelector("h2.title, h2, blockquote");
    if (quote && quote.textContent.trim()) {
      const h = document.createElement("h2");
      h.textContent = quote.textContent.trim();
      contentCell.push(h);
    }
    const attribution = element.querySelector("p.details, .title-cont p, p");
    if (attribution && attribution.textContent.trim()) {
      const p = document.createElement("p");
      p.innerHTML = attribution.innerHTML.trim();
      contentCell.push(p);
    }
    if (contentCell.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [[contentCell]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-quote", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-family.js
  function parse7(element, { document }) {
    const cards = Array.from(element.querySelectorAll('.sbc-kr-family-cards__card, a[class*="card"]'));
    const cells = [];
    cards.forEach((card) => {
      const imgEl = card.querySelector(".sbc-kr-family-cards__card__image img:not(.sr-only), .sbc-kr-family-cards__card__image img, img:not(.sr-only), img");
      let image = null;
      if (imgEl) {
        const src = imgEl.getAttribute("src") || imgEl.getAttribute("data-src") || imgEl.getAttribute("data-lazy-src");
        if (src && !src.startsWith("data:")) {
          image = document.createElement("img");
          image.src = src;
          const altSource = card.querySelector(".sbc-kr-family-cards__card__image img[alt]");
          const alt = imgEl.getAttribute("alt") || altSource && altSource.getAttribute("alt");
          if (alt) image.alt = alt;
        }
      }
      const textCell = [];
      const label = card.querySelector('.sbc-kr-family-cards__card__label, [class*="__label"]');
      if (label && label.textContent.trim()) {
        const heading = document.createElement("h3");
        heading.textContent = label.textContent.trim();
        textCell.push(heading);
      }
      const description = card.querySelector(".sbc-kr-family-cards__card__description, .sbc-kr-family-cards__card__content p, p");
      if (description && description.textContent.trim()) {
        const p = document.createElement("p");
        p.textContent = description.textContent.trim();
        textCell.push(p);
      }
      const href = card.getAttribute("href");
      const ctaTextEl = card.querySelector('.sbc-kr-family-cards__card__cta__text, [class*="__cta__text"], .sbc-kr-family-cards__card__cta');
      const ctaText = ctaTextEl ? ctaTextEl.textContent.trim() : "";
      if (href && ctaText) {
        const cta = document.createElement("a");
        cta.href = href;
        cta.textContent = ctaText;
        textCell.push(cta);
      }
      if (image || textCell.length) {
        cells.push([image || "", textCell.length ? textCell : ""]);
      }
    });
    if (cells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-family", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-locations.js
  function parse8(element, { document }) {
    const items = Array.from(element.querySelectorAll('.sbc-locations-grid-kr__item, [class*="__item"]:has(> a)'));
    const links = items.length ? items.map((i) => i.querySelector("a") || i) : Array.from(element.querySelectorAll('.sbc-locations-grid-kr__item__link, a[class*="__item__link"]'));
    const cells = [];
    links.forEach((link) => {
      let imgSrc = null;
      const imgEl = link.querySelector(".sbc-locations-grid-kr__item__image img, img:not(.sr-only), img");
      if (imgEl) {
        const src = imgEl.getAttribute("src") || imgEl.getAttribute("data-src");
        if (src && !src.startsWith("data:")) imgSrc = src;
      }
      if (!imgSrc) {
        const imageDiv = link.querySelector('.sbc-locations-grid-kr__item__image, [class*="__item__image"]');
        if (imageDiv) {
          const inlineBg = imageDiv.getAttribute("style") || "";
          const m = inlineBg.match(/background-image\s*:\s*url\((['"]?)(.*?)\1\)/i);
          if (m) imgSrc = m[2];
        }
      }
      let image = null;
      if (imgSrc) {
        image = document.createElement("img");
        image.src = imgSrc;
      }
      const nameEl = link.querySelector('.sbc-locations-grid-kr__item__name, [class*="__item__name"], span');
      const href = link.getAttribute("href") || link.querySelector("a") && link.querySelector("a").getAttribute("href");
      let nameCell = "";
      if (nameEl && nameEl.textContent.trim()) {
        if (href) {
          const a = document.createElement("a");
          a.href = href;
          a.textContent = nameEl.textContent.trim();
          nameCell = a;
        } else {
          const heading = document.createElement("h3");
          heading.textContent = nameEl.textContent.trim();
          nameCell = heading;
        }
      }
      if (image || nameCell) {
        cells.push([image || "", nameCell]);
      }
    });
    if (cells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-locations", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-cta.js
  function parse9(element, { document }) {
    const contentCell = [];
    const heading = element.querySelector('.sbc-cta-fullwidth-kr__title, h2, [class*="__title"]');
    if (heading && heading.textContent.trim()) {
      const h = document.createElement("h2");
      h.textContent = heading.textContent.trim();
      contentCell.push(h);
    }
    const description = element.querySelector(".sbc-cta-fullwidth-kr__description, .sbc-cta-fullwidth-kr__content p, p");
    if (description && description.textContent.trim()) {
      const p = document.createElement("p");
      p.textContent = description.textContent.trim();
      contentCell.push(p);
    }
    const ctas = Array.from(element.querySelectorAll(".sbc-cta-fullwidth-kr__button-wrapper a, a.btn-kr"));
    ctas.forEach((a) => {
      const href = a.getAttribute("href");
      if (!href) return;
      const span = a.querySelector("span");
      const link = document.createElement("a");
      link.href = href;
      link.textContent = (span ? span.textContent : a.textContent).trim();
      contentCell.push(link);
    });
    if (contentCell.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [[contentCell]];
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-cta", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/kaufmanrossin-cleanup.js
  var TransformHook = {
    beforeTransform: "beforeTransform",
    afterTransform: "afterTransform"
  };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      WebImporter.DOMUtils.remove(element, [
        ".announcement-wrapper",
        ".mktoForm",
        "#mktoStyleLoaded",
        "#rta_contact_us_div",
        ".grecaptcha-badge",
        "#captcha",
        ".g-recaptcha-response",
        // Cookiebot consent dialog + prefetch container (not page content)
        "#CybotCookiebotDialog",
        "#CybotCookiebotDialogBodyUnderlay",
        '[id^="CybotCookiebot"]'
      ]);
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, [
        "header",
        '[id^="sbc-kaufman-footer-block"]',
        "iframe",
        "script",
        "style",
        "noscript",
        "link"
      ]);
    }
  }

  // tools/importer/transformers/kaufmanrossin-sections.js
  var TransformHook2 = {
    beforeTransform: "beforeTransform",
    afterTransform: "afterTransform"
  };
  function resolveSectionElement(element, selectors) {
    for (const selector of selectors) {
      const match = element.querySelector(selector);
      if (match) {
        return match.closest("section") || match;
      }
    }
    return null;
  }
  function transform2(hookName, element, payload) {
    if (hookName === TransformHook2.afterTransform) {
      const template = payload && payload.template;
      const sections = template && template.sections;
      if (!Array.isArray(sections) || sections.length < 2) {
        return;
      }
      const document = element.ownerDocument;
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
        const sectionEl = resolveSectionElement(element, selectors);
        if (!sectionEl) {
          continue;
        }
        if (section.style) {
          const metadataBlock = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          sectionEl.after(metadataBlock);
        }
        if (i > 0) {
          const prev = sectionEl.previousElementSibling;
          if (!prev || prev.tagName !== "HR") {
            const hr = document.createElement("hr");
            sectionEl.before(hr);
          }
        }
      }
    }
  }

  // tools/importer/import-homepage.js
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "Kaufman Rossin homepage - hero, family cards, industries accordion, video banner, half-image copy sections, quote callout, locations grid, and full-width CTA.",
    urls: [
      "https://kaufmanrossin.com/"
    ],
    blocks: [
      { name: "hero-homepage", instances: [".sbc-hero-homepage-kr"] },
      { name: "cards-insights", instances: ["#sbc-kr-family-cards-block_9fe867ec551b0d316b4e866d856711c8"] },
      { name: "accordion-industries", instances: [".sbc-industries-accordion-kr"] },
      { name: "video-banner", instances: [".sbc-video-banner-kr"] },
      { name: "columns-halfimage", instances: [".sbc-half-image-copy-kr"] },
      { name: "columns-quote", instances: [".sbc-content-callout-quote"] },
      { name: "cards-family", instances: ["#sbc-kr-family-cards-block_fb043f0b1498e890dfb1c74c9e663634"] },
      { name: "cards-locations", instances: [".sbc-locations-grid-kr"] },
      { name: "hero-cta", instances: [".sbc-cta-fullwidth-kr"] }
    ],
    sections: [
      { id: "rc3", name: "section-hero", selector: [".sbc-hero-homepage-kr"], style: null, blocks: ["hero-homepage"], defaultContent: [] },
      { id: "rc4", name: "section-insights-cards", selector: ["#sbc-kr-family-cards-block_9fe867ec551b0d316b4e866d856711c8"], style: null, blocks: ["cards-insights"], defaultContent: [] },
      { id: "rc5", name: "section-industries", selector: [".sbc-industries-accordion-kr"], style: null, blocks: ["accordion-industries"], defaultContent: [".sbc-industries-accordion-kr__title"] },
      { id: "rc6", name: "section-video-banner", selector: [".sbc-video-banner-kr"], style: null, blocks: ["video-banner"], defaultContent: [] },
      { id: "rc7", name: "section-solutions", selector: ["#sbc-half-image-copy-kr-block_1cae70abecd3182dbe13054a48d5df2e"], style: null, blocks: ["columns-halfimage"], defaultContent: [] },
      { id: "rc8", name: "section-legacy", selector: ["#sbc-half-image-copy-kr-block_9c9f5ff64294364bf6c79f9a33937f2a"], style: null, blocks: ["columns-halfimage"], defaultContent: [] },
      { id: "rc9", name: "section-quote", selector: [".sbc-content-callout-quote"], style: null, blocks: ["columns-quote"], defaultContent: [] },
      { id: "rc10", name: "section-family-cards", selector: ["#sbc-kr-family-cards-block_fb043f0b1498e890dfb1c74c9e663634"], style: null, blocks: ["cards-family"], defaultContent: [] },
      { id: "rc11", name: "section-locations", selector: [".sbc-locations-grid-kr"], style: null, blocks: ["cards-locations"], defaultContent: [".sbc-locations-grid-kr__title"] },
      { id: "rc12", name: "section-cta", selector: [".sbc-cta-fullwidth-kr"], style: null, blocks: ["hero-cta"], defaultContent: [] }
    ]
  };
  var parsers = {
    "hero-homepage": parse,
    "cards-insights": parse2,
    "accordion-industries": parse3,
    "video-banner": parse4,
    "columns-halfimage": parse5,
    "columns-quote": parse6,
    "cards-family": parse7,
    "cards-locations": parse8,
    "hero-cta": parse9
  };
  var transformers = [
    transform,
    ...PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [transform2] : []
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), { template: PAGE_TEMPLATE });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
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
            section: blockDef.section || null
          });
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  var import_homepage_default = {
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
      pageBlocks.forEach((block) => {
        if (!block.element.parentNode) return;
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
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const rawPath = new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "");
      const path = WebImporter.FileUtils.sanitizePath(rawPath || "/index");
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
