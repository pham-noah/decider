/* Every hit of one capture group in a regex, in file order.
 *
 * Both gates scrape lists out of index.html and sw.js with the same one-line
 * idiom — `[...text.matchAll(re)].map((m) => m[1])` — repeated seven times
 * across check.mjs and ci.mjs. It lives here so a group index that has to
 * change (cssRefs reads group 2, not 1) or an empty list is fixed once.
 *
 *   grab(/src="games\/([^"?]+)/g, html)
 */
export const grab = (re, text, group = 1) => [...text.matchAll(re)].map((m) => m[group]);
