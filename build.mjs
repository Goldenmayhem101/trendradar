// TrendRadar static site generator. Run: node build.mjs
import { makeSite, esc } from './lib.mjs';
import { photo, sized, img, banner, creditsPage } from './photos.mjs';
import { liveSection, livePage } from './live.mjs';
import { articles, CATS } from './data/articles.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const ORIGIN = process.env.SITE_URL || 'https://trendradar.mannohydra.workers.dev';
const cfg = {
  root, origin: ORIGIN, name: 'TrendRadar', key: 'tr', themeColor: '#0a1226', icon: 'radar', fonts: 'family=Space+Grotesk:wght@600;700&family=Manrope:wght@400;500;600;700;800',
  logoHtml: 'Trend<em>Radar</em>', searchPlaceholder: 'Search headlines and topics',
  tagline: 'Short, sourced summaries of what is trending. Every item links to its original source.',
  disclaimer: 'Photos are illustrative and do not show the events in the stories. TrendRadar writes its own short summaries and always links to the original publisher. We do not publish rankings, sales or traffic figures of our own. Numbers shown are attributed to the named source and can change. Not financial or professional advice. Live headlines are pulled automatically from publishers\' feeds and are not summarised or checked by TrendRadar.',
  nav: [{ href: '/latest/', label: 'Live' }, { href: '/explorer/', label: 'Trend Explorer' }, { href: '/favorites/', label: 'Saved' }, { href: '/about/', label: 'Methodology' }],
  analytics: process.env.ANALYTICS || '',
};
const site = makeSite(cfg);
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmtDate = d => { const p = d.split('-'); if (p.length === 3) return `${MON[+p[1] - 1]} ${+p[2]}, ${p[0]}`; if (p.length === 2) return `${MON[+p[1] - 1]} ${p[0]}`; return p[0]; };
const exact = a => a.date.length === 10;
const month = a => a.date.slice(0, 7);
const sorted = [...articles].sort((a, b) => (b.date + '-99').slice(0, 10).localeCompare((a.date + '-99').slice(0, 10)));
const url = a => `/${a.cat}/${a.slug}/`;
const pic = a => photo('t-' + a.cat, articles.filter(x => x.cat === a.cat).indexOf(a));
const idx = a => articles.indexOf(a);
const meta = a => `<span><i class="icon-newspaper" aria-hidden="true"></i>${esc(a.source)}</span><span><i class="icon-calendar" aria-hidden="true"></i>${fmtDate(a.date)}${exact(a) ? '' : '*'}</span>`;
const LOOK = { global: ['globe', '#2f7bff'], entertainment: ['clapperboard', '#d6336c'], tech: ['cpu', '#0891b2'], music: ['music', '#8b5cf6'], viral: ['trending-up', '#e5610f'], products: ['shopping-bag', '#0f9d6e'], country: ['map-pin', '#ca8a04'] };

const index = articles.map(a => ({ slug: a.slug, title: a.title, cat: CATS[a.cat], url: url(a), desc: a.summary, img: pic(a) ? sized(pic(a), 500) : '', tile: LOOK[a.cat][0], hue: LOOK[a.cat][1], meta: meta(a), text: [a.country, a.source, CATS[a.cat]].join(' ') }));
site.out('assets/js/data.js', `window.SITE_INDEX=${JSON.stringify(index)};window.TR_ARTS=${JSON.stringify(articles.map(a => ({ slug: a.slug, cat: a.cat, country: a.country, month: month(a), date: a.date, title: a.title })))};window.TR_CATS=${JSON.stringify(CATS)};`);

const card = a => `<article class="card" data-cat="${a.cat}" data-country="${esc(a.country)}" data-month="${month(a)}" data-text="${esc((a.title + ' ' + a.summary + ' ' + a.source + ' ' + a.country).toLowerCase())}"><button class="favbtn" data-slug="${a.slug}" aria-pressed="false"></button><div class="tile" style="--h:${LOOK[a.cat][1]}" aria-hidden="true"><i class="icon-${LOOK[a.cat][0]}"></i>${img(pic(a))}</div><a class="cl" href="${url(a)}"><span class="badge">${CATS[a.cat]}</span><h3>${esc(a.title)}</h3><p>${esc(a.summary.split('. ')[0])}.</p><div class="meta">${meta(a)}</div></a></article>`;
const countries = [...new Set(articles.map(a => a.country))].sort();
const months = [...new Set(articles.map(month))].sort().reverse();
const monthLabel = m => { const p = m.split('-'); return p.length === 2 ? `${MON[+p[1] - 1]} ${p[0]}` : p[0]; };

// ---- home
site.out('index.html', site.shell({
  url: '/', title: 'TrendRadar: sourced summaries of what is trending in news, tech, music and culture', desc: `${articles.length} short summaries across global news, entertainment, tech, music, viral culture and trending products, each linked to its original source with the date shown.`,
  body: `<section class="hero"><div class="wrap hgrid"><div>
<div class="pill"><i class="icon-radar" aria-hidden="true"></i>${articles.length} stories on the radar</div>
<h1>What is trending, <em>with the sources</em></h1><p class="lead">Short summaries of current stories. Every item names its publisher, shows its date and links to the original.</p>
<div class="searchbox has-btn"><i class="icon-search" aria-hidden="true"></i><input type="search" placeholder="Search headlines and topics" aria-label="Search" autocomplete="off"><div class="qres"></div><button type="button" class="btn sbtn" data-go="/explorer/" aria-label="Search"><i class="icon-arrow-right" aria-hidden="true"></i><span>Search</span></button></div>
<div class="try"><span>Try:</span><a href="/explorer/?c=tech">Tech</a><a href="/explorer/?c=entertainment">Entertainment</a><a href="/explorer/?c=music">Music</a><a href="/explorer/">Trend Explorer</a></div>
<div class="trust"><span><i class="icon-link" aria-hidden="true"></i>Every story linked</span><span><i class="icon-calendar" aria-hidden="true"></i>Dates shown</span><span><i class="icon-shield-check" aria-hidden="true"></i>No made-up rankings</span></div></div>
<div class="vis collage">${sorted.filter(exact).filter((a, i, l) => l.findIndex(x => x.cat === a.cat) === i).slice(0, 3).map(a => `<a href="${url(a)}">${img(pic(a), 960, true)}<span>${esc(a.title)}</span></a>`).join('')}</div></div></section>
<section class="block" style="padding-bottom:6px"><div class="wrap"><nav class="rounds" aria-label="Topics">${Object.keys(CATS).map(c => `<a class="round" style="--h:${LOOK[c][1]}" href="/explorer/?c=${c}"><span class="ic"><i class="icon-${LOOK[c][0]}" aria-hidden="true"></i>${img(photo('t-' + c), 330, true)}</span>${CATS[c]}</a>`).join('')}</nav></div></section>
<section class="block"><div class="wrap"><div class="sh"><div><h2>Latest</h2><p>Newest first.</p></div><a href="/explorer/">All stories <i class="icon-arrow-right" aria-hidden="true"></i></a></div><div class="lede">${(a => `<a class="feature${pic(a) ? ' has-ph' : ''}" style="--h:${LOOK[a.cat][1]}" href="${url(a)}">${img(pic(a), 960)}<i class="icon-${LOOK[a.cat][0]}" aria-hidden="true"></i><span class="kick">${CATS[a.cat]}</span><h3>${esc(a.title)}</h3><p>${esc(a.summary.split('. ')[0])}.</p><div class="meta">${meta(a)}</div></a>`)(sorted.filter(exact)[0])}<ol class="list">${sorted.filter(exact).slice(1, 6).map(a => `<li><a href="${url(a)}"><span class="thumb">${img(pic(a), 250)}</span><span><b>${esc(a.title)}</b><small>${esc(a.source)} · ${fmtDate(a.date)}</small></span></a></li>`).join('')}</ol></div></div></section>
<section class="block"><div class="wrap"><div class="sh"><div><h2>More stories</h2></div></div><div class="grid">${sorted.filter(exact).slice(6, 12).map(card).join('')}</div></div></section>
${liveSection("Live headlines", "Updated automatically every few hours.")}
<section class="block hidden"><div class="wrap"><div class="sh"><h2>Recently viewed</h2></div><div class="grid" id="recent"></div></div></section>
<section class="block"><div class="wrap why"><div><i class="icon-link" aria-hidden="true"></i><b>Sourced</b><p>Summaries are in our own words and point you to the original publisher.</p></div><div><i class="icon-calendar" aria-hidden="true"></i><b>Dated</b><p>If we could not confirm the exact day, we show the month and mark it.</p></div><div><i class="icon-lock" aria-hidden="true"></i><b>No account</b><p>Saved stories stay in your own browser.</p></div></div></section>`, scripts: ['/assets/js/app.js'],
}));

// ---- explorer
site.out('explorer/index.html', site.shell({
  url: '/explorer/', title: 'Trend Explorer: filter stories by country, category and date | TrendRadar', desc: 'Filter TrendRadar summaries by country, category and month. Every story links to its original source.',
  body: `<div class="wrap"><div class="crumbs"><a href="/">Home</a> / Trend Explorer</div><h1>Trend Explorer</h1>
<div class="ex"><div class="fgrid"><div><label for="xc">Category</label><select id="xc"><option value="">All categories</option>${Object.keys(CATS).map(c => `<option value="${c}">${CATS[c]}</option>`).join('')}</select></div><div><label for="xn">Country</label><select id="xn"><option value="">All countries</option>${countries.map(c => `<option>${esc(c)}</option>`).join('')}</select></div><div><label for="xm">Date</label><select id="xm"><option value="">Any date</option>${months.map(m => `<option value="${m}">${monthLabel(m)}</option>`).join('')}</select></div><div><label for="xq">Search</label><input id="xq" type="search" placeholder="Filter by keyword"></div></div></div>
<p><strong id="xcount"></strong> <span class="dnote">* month only: exact publication day not verified.</span></p>
<div class="grid" id="art-list">${sorted.map(card).join('')}</div><div id="xnone" class="empty hidden">No stories match those filters.</div></div>`, scripts: ['/assets/js/app.js'],
}));

// ---- articles
for (const a of articles) {
  const rel = articles.filter(x => x.slug !== a.slug && (x.cat === a.cat || x.country === a.country)).slice(0, 3);
  const ld = { '@context': 'https://schema.org', '@type': 'WebPage', name: a.title, description: a.summary, ...(exact(a) ? { datePublished: a.date } : {}), citation: a.url };
  site.out(`${a.cat}/${a.slug}/index.html`, site.shell({
    url: url(a), slug: a.slug, ogType: 'article', jsonld: ld, title: `${a.title} | TrendRadar`, desc: a.summary.slice(0, 200),
    body: `<div class="wrap" style="max-width:820px"><div class="crumbs"><a href="/">Home</a> / <a href="/explorer/?c=${a.cat}">${CATS[a.cat]}</a></div>
<span class="badge">${CATS[a.cat]}</span><h1>${esc(a.title)}</h1>
<p class="byline"><span class="tag">${esc(a.type)}</span><span class="tag">${esc(a.country)}</span>Source: <strong>${esc(a.source)}</strong> &middot; ${exact(a) ? fmtDate(a.date) : fmtDate(a.date) + ' (exact day not verified)'}</p>
${banner(pic(a), 'Illustrative photo, not from this story. ')}<div class="panel"><h2>Summary</h2><p>${esc(a.summary)}</p></div>
<div class="panel"><h2>Context and caveats</h2><p>${esc(a.context)}</p></div>
<div class="tools noprint"><a class="btn srcbtn" href="${a.url}" rel="noopener" target="_blank">Read the original at ${esc(a.source)}</a><button class="btn alt favbtn" style="position:static;width:auto;height:auto;padding:10px 16px;border-radius:12px" data-slug="${a.slug}" aria-pressed="false"></button></div>
<p class="dnote">This is our own short summary of the linked article and may not include later updates. For the full, current story, use the source link.</p>
${rel.length ? `<div class="panel noprint"><h3>Related</h3>${rel.map(x => `<p><a href="${url(x)}">${esc(x.title)}</a></p>`).join('')}</div>` : ''}</div>`, scripts: ['/assets/js/app.js'],
  }));
}

site.out('favorites/index.html', site.shell({
  url: '/favorites/', title: 'Saved stories | TrendRadar', desc: 'Your saved TrendRadar stories, stored on this device.', noindex: true,
  body: `<div class="wrap"><div class="crumbs"><a href="/">Home</a> / Saved</div><h1>Saved stories</h1><div class="grid" id="favs"></div></div>`, scripts: ['/assets/js/app.js'],
}));
const simple = (u, title, desc, html) => site.out(`${u}index.html`, site.shell({ url: u, title: `${title} | TrendRadar`, desc, body: `<div class="wrap" style="max-width:760px;padding-top:30px">${html}</div>` }));
simple('/about/', 'Methodology', 'How TrendRadar selects, summarises and attributes stories.', `<h1>Methodology</h1><p>TrendRadar is a small, independent reading list. Each entry is a short summary we wrote ourselves of one article from a named publisher, with a link to the original.</p><h2>What we do</h2><ul><li>Name the publisher and show the publication date. Where a publisher blocked automated checks, we show only the month and mark it with an asterisk.</li><li>Label each item as reporting, official data, commentary or a shopping guide.</li><li>Attribute every number to its source. We do not invent rankings, sales figures or traffic statistics.</li></ul><h2>What we do not do</h2><ul><li>We do not copy articles. Summaries are short and in our own words; read the original for the full story.</li><li>We do not claim summaries are current. Stories change, so always check the source.</li></ul><h2>Corrections</h2><p>If a summary misstates its source, tell us and we will fix it.</p>`);
simple('/privacy/', 'Privacy', 'TrendRadar privacy information.', `<h1>Privacy</h1><p>TrendRadar does not ask you to create an account. Saved stories, recently viewed items and your theme choice are stored in your own browser (local storage) and not sent to our servers. The site may use privacy-friendly, cookieless analytics to count visits.</p>`);
site.out('404.html', site.shell({ url: '/404.html', noindex: true, title: 'Page not found | TrendRadar', desc: 'Page not found.', body: `<div class="wrap" style="padding:60px 18px;text-align:center"><h1>Signal lost</h1><p><a class="btn" href="/explorer/">Open Trend Explorer</a></p></div>` }));

livePage(site, cfg.name, "Live headlines", "Headlines pulled automatically from publishers' feeds. Each link opens the original story.");
creditsPage(site, cfg.name);
site.finish();
console.log(`TrendRadar: ${articles.length} articles, ${site.pages.length} indexable pages`);

// TrendRadar defaults to the dark navy theme unless the visitor chose light.
import fs from 'node:fs';
(function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { if (f.name === 'node_modules' || f.name.startsWith('.')) continue; const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else if (f.name.endsWith('.html')) { const s = fs.readFileSync(p, 'utf8'), t = s.replace("matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'", "'dark'").replace('data-theme="light"', 'data-theme="dark"'); if (t !== s) fs.writeFileSync(p, t); } } })(root);
