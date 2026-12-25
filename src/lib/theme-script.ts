/**
 * The page theme before the first paint. The layout's inline head script and useTheme share this rule: the visitor's
 * stored choice, else the system's light preference, else dark.
 */

/** Where useTheme keeps the visitor's choice */
export const THEME_STORAGE_KEY = 'site.theme';

/**
 * Sets html[data-theme] before the first paint, so the page is not restyled as a whole once React starts, and a stored
 * choice that differs from the system never shows the other theme first. Blocked storage leaves the system preference,
 * and nothing in here can throw into the loader script that follows it in the same tag.
 */
export const THEME_SCRIPT =
  `(function(){try{var t=null;try{t=localStorage.getItem('${THEME_STORAGE_KEY}')}catch(e){}` +
  "document.documentElement.setAttribute('data-theme',(t==='light'||t==='dark')?t:" +
  "(window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches)?'light':'dark')}catch(e){}})();";
