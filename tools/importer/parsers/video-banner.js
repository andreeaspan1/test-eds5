/* eslint-disable */
/* global WebImporter */
/**
 * Parser for video-banner. Base block: video.
 * Source: https://kaufmanrossin.com/ (.sbc-video-banner-kr)
 * Generated: 2026-07-06
 *
 * Library convention (video): 1 column, 2 rows.
 *   Row 1: block name
 *   Row 2: video source link and/or poster image (+ optional overlay text for
 *          the banner variant).
 * Source: an overlay card (h2 + p), a background/poster <img>, and a Play
 * control. The video URL is opened via a JS lightbox and has no static href,
 * so the poster image plus overlay heading and paragraph are emitted; a video
 * link is included only if one is discoverable in the DOM.
 */
export default function parse(element, { document }) {
  const contentCell = [];

  // Video source link. The Play control carries the video URL in a
  // data-video-url attribute (Vimeo/YouTube); also handle explicit anchors.
  const playBtn = element.querySelector('[data-video-url], .sbc-video-banner-kr__play-btn');
  const anchorEl = element.querySelector('a[href$=".mp4"], a[href*="youtube"], a[href*="vimeo"], a[data-lity]');
  const videoUrl = (playBtn && (playBtn.getAttribute('data-video-url') || playBtn.getAttribute('data-video')))
    || (anchorEl && (anchorEl.getAttribute('href') || anchorEl.getAttribute('data-video')))
    || (element.querySelector('[data-video-src]') && element.querySelector('[data-video-src]').getAttribute('data-video-src'));
  if (videoUrl) {
    const link = document.createElement('a');
    link.href = videoUrl;
    link.textContent = videoUrl;
    contentCell.push(link);
  }

  // Poster / background image. On the live page it is an inline
  // background-image on .sbc-video-banner-kr__background; on the scraped
  // source it is an <img>. Skip inline data: URIs (play-button SVG).
  const bgEl = element.querySelector('.sbc-video-banner-kr__background');
  let posterSrc = null;
  const bgImgEl = element.querySelector('.sbc-video-banner-kr__background > img, .sbc-video-banner-kr__background img');
  if (bgImgEl) {
    const src = bgImgEl.getAttribute('src') || bgImgEl.getAttribute('data-src');
    if (src && !src.startsWith('data:')) posterSrc = src;
  }
  if (!posterSrc && bgEl) {
    const inlineBg = bgEl.getAttribute('style') || '';
    const m = inlineBg.match(/background-image\s*:\s*url\((['"]?)(.*?)\1\)/i);
    if (m) posterSrc = m[2];
  }
  if (posterSrc) {
    const poster = document.createElement('img');
    poster.src = posterSrc;
    contentCell.push(poster);
  }

  // Overlay heading and paragraph (banner variant content).
  const heading = element.querySelector('.sbc-video-banner-kr__title, h2, [class*="__title"]');
  if (heading && heading.textContent.trim()) {
    const h = document.createElement('h2');
    h.textContent = heading.textContent.trim();
    contentCell.push(h);
  }

  const description = element.querySelector('.sbc-video-banner-kr__description, .sbc-video-banner-kr__card p, p');
  if (description && description.textContent.trim()) {
    const p = document.createElement('p');
    p.textContent = description.textContent.trim();
    contentCell.push(p);
  }

  // Empty-block guard.
  if (contentCell.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [[contentCell]];

  const block = WebImporter.Blocks.createBlock(document, { name: 'video-banner', cells });
  element.replaceWith(block);
}
