// Everything on this page that changes comes from the signed list the launcher reads too.
const $ = id => document.getElementById(id);
const size = n => n >= 1e9 ? `${(n / 1e9).toFixed(2)} GB` : `${n < 1e7 ? (n / 1e6).toFixed(1) : Math.round(n / 1e6)} MB`;
const make = (tag, text, more = {}) => Object.assign(document.createElement(tag), { textContent: text }, more);
const web = url => typeof url === 'string' && url.startsWith('https://');
const from = (game, path) => (web(game.at?.[0]) ? game.at[0] : '') + path;

function card(game) {
  const box = make('li', '', { id: game.id });
  const cover = game.art?.cover?.path;
  box.append(cover ? make('img', '', { className: 'cover', src: from(game, cover), alt: '', loading: 'lazy' }) : make('div', game.title, { className: 'cover none' }));
  box.append(make('h3', game.title));
  box.append(make('p', [game.version, size(game.size), game.copy || game.disc ? 'needs your own copy' : ''].filter(Boolean).join(' · ')));
  const links = make('div', '');
  for (const l of game.links ?? []) if (web(l.url)) links.append(make('a', l.title, { href: l.url }));
  links.append(make('a', 'File', { href: from(game, game.pack), download: '' }));
  box.append(links);
  return box;
}

try {
  const answer = await fetch('feed.json', { cache: 'no-cache' });
  // No list at all: nothing was ever given out from here.
  const list = answer.status === 404 ? { games: [] } : JSON.parse(new TextDecoder().decode(Uint8Array.from(atob((await answer.json()).catalog), c => c.charCodeAt(0))));
  const app = list.games.filter(g => g.kind === 'launcher').sort((a, b) => b.version_code - a.version_code)[0];
  if (app) {
    $('get').href = from(app, app.pack);
    $('get').textContent = 'Download for Android';
    $('about').textContent = `Version ${app.version}, ${size(app.size)}`;
    $('hash').textContent = app.sha256;
  } else {
    $('get').textContent = 'The launcher on GitHub';
    $('about').textContent = 'The first version isn\u2019t out yet. It will be right here.';
    $('file').hidden = true;
  }
  const games = list.games.filter(g => g.kind === 'game' || !g.kind).sort((a, b) => a.title.localeCompare(b.title));
  if (games.length) {
    $('list').append(...games.map(card));
    $('games').hidden = false;
  }
  const packer = list.things?.find(t => t.id === 'packer' && web(t.url));
  if (packer) {
    $('packer-get').href = packer.url;
    $('packer-about').textContent = `Version ${packer.version}, ${size(packer.size)}`;
    $('packer').hidden = false;
  }
  if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
} catch {
  $('about').textContent = 'The list can\u2019t be read right now. Please try again in a minute.';
}
