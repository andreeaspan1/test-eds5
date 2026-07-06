/*
 * Video Banner Block
 * Full-bleed banner: navy content card floating over a background photo,
 * with a circular play button that opens/plays a Vimeo (or other) video.
 */

function parseVideoUrl(link) {
  const url = new URL(link, window.location.href);
  const isVimeo = link.includes('vimeo');
  const isYoutube = link.includes('youtube') || link.includes('youtu.be');
  if (isVimeo) {
    // https://player.vimeo.com/video/803236744?h=f1fc4f610f
    const [, video] = url.pathname.split('/').filter(Boolean).slice(-1);
    const id = url.pathname.split('/').filter(Boolean).pop();
    const h = url.searchParams.get('h');
    const params = new URLSearchParams({ autoplay: '1', ...(h ? { h } : {}) });
    return {
      type: 'vimeo',
      embed: `https://player.vimeo.com/video/${id || video}?${params.toString()}`,
    };
  }
  if (isYoutube) {
    let vid = url.searchParams.get('v');
    if (url.hostname.includes('youtu.be')) [, vid] = url.pathname.split('/');
    return {
      type: 'youtube',
      embed: `https://www.youtube.com/embed/${vid}?autoplay=1&rel=0`,
    };
  }
  return { type: 'file', embed: link };
}

function buildEmbed(link) {
  const { type, embed } = parseVideoUrl(link);
  const wrapper = document.createElement('div');
  wrapper.className = 'video-banner-embed';
  if (type === 'file') {
    wrapper.innerHTML = `<video controls autoplay playsinline src="${embed}"></video>`;
  } else {
    wrapper.innerHTML = `<iframe src="${embed}" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="Video"></iframe>`;
  }
  return wrapper;
}

/**
 * loads and decorates the block
 * @param {Element} block The block element
 */
export default async function decorate(block) {
  // Extract authored content from the single cell.
  const cell = block.querySelector(':scope > div > div') || block;
  const link = cell.querySelector('a');
  const videoUrl = link ? link.href : '';
  const picture = cell.querySelector('picture');
  const heading = cell.querySelector('h1, h2, h3, h4, h5, h6');
  // First paragraph that is not the link/picture wrapper = description.
  const paragraphs = [...cell.querySelectorAll('p')];
  const description = paragraphs.find(
    (p) => !p.querySelector('a') && !p.querySelector('picture'),
  );

  // Build content card.
  const content = document.createElement('div');
  content.className = 'video-banner-content';
  const card = document.createElement('div');
  card.className = 'video-banner-card';
  if (heading) card.append(heading);
  if (description) card.append(description);
  content.append(card);

  // Build background with poster image + play button.
  const background = document.createElement('div');
  background.className = 'video-banner-background';
  if (picture) {
    const posterWrap = document.createElement('div');
    posterWrap.className = 'video-banner-poster';
    posterWrap.append(picture);
    background.append(posterWrap);
  }

  const playBtn = document.createElement('button');
  playBtn.type = 'button';
  playBtn.className = 'video-banner-play';
  playBtn.setAttribute('aria-label', 'Play Video');
  playBtn.innerHTML = `
    <svg viewBox="0 0 60 60" width="60" height="60" aria-hidden="true" focusable="false">
      <circle cx="30" cy="30" r="29" fill="white" fill-opacity="0.9" stroke="#003b6a" stroke-width="2"></circle>
      <path d="M24 20L44 30L24 40V20Z" fill="#003b6a"></path>
    </svg>`;
  if (videoUrl) {
    playBtn.addEventListener('click', () => {
      const embed = buildEmbed(videoUrl);
      background.textContent = '';
      background.append(embed);
      block.classList.add('video-banner-playing');
    });
  }
  background.append(playBtn);

  // Rebuild block.
  block.textContent = '';
  block.append(content, background);
}
