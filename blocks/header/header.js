import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

// media query match that indicates mobile/tablet width
const isDesktop = window.matchMedia('(min-width: 900px)');

function closeAllDropdowns(nav, except) {
  nav.querySelectorAll('.nav-main .nav-drop[aria-expanded="true"]').forEach((drop) => {
    if (drop !== except) drop.setAttribute('aria-expanded', 'false');
  });
}

function toggleMenu(nav, expanded) {
  const open = expanded !== undefined ? expanded : nav.getAttribute('aria-expanded') !== 'true';
  nav.setAttribute('aria-expanded', open ? 'true' : 'false');
  const button = nav.querySelector('.nav-hamburger button');
  if (button) button.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  document.body.style.overflowY = open && !isDesktop.matches ? 'hidden' : '';
  if (!open) closeAllDropdowns(nav);
}

/**
 * Build the search form (controls are created in JS, not authored in the fragment).
 */
function buildSearch() {
  const search = document.createElement('div');
  search.className = 'nav-search';
  const form = document.createElement('form');
  form.setAttribute('role', 'search');
  form.action = '/search/';
  form.method = 'get';
  const input = document.createElement('input');
  input.type = 'search';
  input.name = 's';
  input.setAttribute('aria-label', 'Search for:');
  input.placeholder = 'Search';
  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.setAttribute('aria-label', 'Search');
  submit.innerHTML = '<span class="nav-search-icon"></span>';
  form.append(input, submit);
  search.append(form);
  return search;
}

/**
 * loads and decorates the header, mainly the nav
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  // load nav as fragment
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);

  // decorate nav DOM
  block.textContent = '';
  const nav = document.createElement('nav');
  nav.id = 'nav';
  while (fragment.firstElementChild) nav.append(fragment.firstElementChild);

  // Fragment sections: 0=sites, 1=utility links, 2=logo, 3=main nav
  const classes = ['sites', 'utility', 'brand', 'main'];
  classes.forEach((c, i) => {
    const section = nav.children[i];
    if (section) section.classList.add(`nav-${c}`);
  });

  const navBrand = nav.querySelector('.nav-brand');
  const navSites = nav.querySelector('.nav-sites');
  const navUtility = nav.querySelector('.nav-utility');
  const navMain = nav.querySelector('.nav-main');

  // Mark the active "site" (first item — CPAs and Advisors)
  if (navSites) {
    const firstSite = navSites.querySelector('li');
    if (firstSite) firstSite.classList.add('active');
  }

  // Top navy bar wraps sites + utility rows
  const topBar = document.createElement('div');
  topBar.className = 'nav-top';
  if (navSites) topBar.append(navSites);
  if (navUtility) topBar.append(navUtility);

  // Main nav: mark items with sub-menus as dropdowns, wire hover + click
  if (navMain) {
    navMain.querySelectorAll(':scope > ul > li').forEach((li) => {
      if (li.querySelector('ul')) {
        li.classList.add('nav-drop');
        li.setAttribute('aria-expanded', 'false');
        const label = li.querySelector('a');
        if (label) {
          const toggle = document.createElement('button');
          toggle.className = 'nav-drop-toggle';
          toggle.type = 'button';
          toggle.setAttribute('aria-label', `Toggle ${label.textContent.trim()}`);
          li.insertBefore(toggle, li.querySelector('ul'));
          toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const open = li.getAttribute('aria-expanded') === 'true';
            closeAllDropdowns(nav, li);
            li.setAttribute('aria-expanded', open ? 'false' : 'true');
          });
        }
        li.addEventListener('mouseenter', () => {
          if (isDesktop.matches) {
            closeAllDropdowns(nav, li);
            li.setAttribute('aria-expanded', 'true');
          }
        });
        li.addEventListener('mouseleave', () => {
          if (isDesktop.matches) li.setAttribute('aria-expanded', 'false');
        });
      }
    });
  }

  // Search sits at the end of the main bar
  const search = buildSearch();

  // Bottom white bar wraps brand + main nav + search
  const bottomBar = document.createElement('div');
  bottomBar.className = 'nav-bottom';
  if (navBrand) bottomBar.append(navBrand);
  if (navMain) bottomBar.append(navMain);
  bottomBar.append(search);

  // hamburger for mobile
  const hamburger = document.createElement('div');
  hamburger.classList.add('nav-hamburger');
  hamburger.innerHTML = `<button type="button" aria-controls="nav" aria-label="Open navigation">
      <span class="nav-hamburger-icon"></span>
    </button>`;
  hamburger.addEventListener('click', () => toggleMenu(nav));

  nav.textContent = '';
  nav.append(topBar, bottomBar);
  // hamburger lives in the bottom bar visually (mobile)
  bottomBar.insertBefore(hamburger, bottomBar.firstChild);

  nav.setAttribute('aria-expanded', 'false');

  // Close mobile menu / reset on breakpoint change
  isDesktop.addEventListener('change', () => {
    toggleMenu(nav, false);
    closeAllDropdowns(nav);
  });

  // Close desktop dropdowns when clicking outside
  document.addEventListener('click', (e) => {
    if (isDesktop.matches && !nav.contains(e.target)) closeAllDropdowns(nav);
  });

  const navWrapper = document.createElement('div');
  navWrapper.className = 'nav-wrapper';
  navWrapper.append(nav);
  block.append(navWrapper);
}
